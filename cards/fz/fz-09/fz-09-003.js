/* Картка fz-09-003. Модель: два точкові когерентні джерела однакової частоти та амплітуди на поверхні води; u = A·cos(kr₁ − ωt) + A·cos(kr₂ − ωt + φ); спадання амплітуди з відстанню не враховано; швидкість хвиль у моделі стала, v = 0,5 м/с. */
(() => {
  const fmt = x => String(+(Math.abs(x) < 1e-12 ? 0 : x).toPrecision(4)).replace('.', ',').replace(/-/g, '−');
  const num = (x, d = 2) => (Math.abs(x) < 1e-12 ? 0 : x).toFixed(d).replace('.', ',').replace(/-/g, '−');
  const st = (o, s) => { Object.assign(o.el.style, s); return o; };
  const info = (lib, svg, y) => { const q = lib.text(svg, '', 'label'); q.el.style.fill = 'var(--text)'; q.el.style.fontSize = '13px'; q.set(8, y); return q; };

  const V = 0.5, X0 = 12, Y0 = 34, PX = 280, W = 1.2, H = 0.84, C = 7, NX = 48, NY = 34;
  const calc = (lam, dr, phi) => {
    const N = dr / lam + phi / 360, frac = Math.abs(N - Math.round(N));
    const amp = 2 * Math.abs(Math.cos(Math.PI * N));
    const kind = frac < 0.02 ? 'максимум' : frac > 0.48 ? 'мінімум' : 'проміжне значення';
    return { N, amp, kind };
  };

  VYDYVO.card({
    id: 'fz-09-003',
    title: 'Інтерференція двох хвиль',
    level: 3,
    tags: ['хвилі', 'інтерференція', 'когерентні джерела', 'різниця ходу', 'суперпозиція'],
    desc: 'Коли хвилі від двох когерентних джерел накладаються, зміщення в кожній точці дорівнює сумі зміщень від обох хвиль. ' +
          'Максимуми виникають там, де різниця ходу з урахуванням початкової різниці фаз відповідає цілому числу довжин хвиль, мінімуми там, де півцілому. ' +
          'Картка показує хвильове поле двох джерел на воді (модель: однакові амплітуди без спадання з відстанню, стала швидкість хвиль 0,5 м/с, відбиття не враховано).',
    formula: '<math display="block"><mi>Δr</mi><mo>=</mo><msub><mi>r</mi><mn>2</mn></msub><mo>−</mo><msub><mi>r</mi><mn>1</mn></msub><mo>,</mo><mspace width="1em"/><mi>N</mi><mo>=</mo><mfrac><mi>Δr</mi><mi>λ</mi></mfrac><mo>+</mo><mfrac><mi>φ</mi><mrow><mn>360</mn><mo>°</mo></mrow></mfrac></math>' +
             '<math display="block"><msub><mi>A</mi><mtext>рез</mtext></msub><mo>=</mo><mn>2</mn><mi>A</mi><mo>|</mo><mi>cos</mi><mo>(</mo><mi>π</mi><mi>N</mi><mo>)</mo><mo>|</mo></math>',
    vars: [
      ['r₁, r₂', 'відстані від джерел до точки', 'м'],
      ['Δr', 'різниця ходу', 'м'],
      ['λ', 'довжина хвилі (λ = v/f)', 'м'],
      ['φ', 'початкова різниця фаз джерел', '°'],
      ['N', 'різниця фаз у точці в долях періоду', '—'],
      ['A_рез', 'амплітуда результуючого коливання', 'в одиницях A']
    ],
    params: [
      { key: 'f', label: 'Частота f', unit: 'Гц', min: 1, max: 4, step: 0.5, def: 2.5 },
      { key: 'd', label: 'Відстань між джерелами d', unit: 'м', min: 0.1, max: 0.8, step: 0.05, def: 0.4 },
      { key: 'phi', label: 'Різниця фаз φ', unit: '°', min: 0, max: 360, step: 15, def: 0 }
    ],
    anim: {
      view: [360, 350],
      setup(svg, lib) {
        const el = { lib, svg, cells: [] };
        for (let j = 0; j < NY; j++) for (let i = 0; i < NX; i++) {
          const r = lib.el(svg, 'rect');
          lib.attr(r, { x: X0 + i * C, y: Y0 + j * C, width: C + 0.3, height: C + 0.3 });
          el.cells.push({ r, x: (i + 0.5) * C / PX, y: (j + 0.5) * C / PX });
        }
        el.s1 = lib.circle(svg, 5, 'bob'); el.s2 = lib.circle(svg, 5, 'bob'); el.pt = lib.circle(svg, 4, 'bob');
        el.pt.el.style.fill = 'var(--text)';
        el.l1 = st(lib.line(svg, ''), { stroke: 'var(--text)', strokeWidth: '1' });
        el.l2 = st(lib.line(svg, ''), { stroke: 'var(--text)', strokeWidth: '1' });
        lib.text(svg, 'вигляд зверху; кольори: гребінь і западина', 'muted-label').set(8, 16);
        el.r1 = info(lib, svg, 292); el.r2 = info(lib, svg, 310); el.r3 = info(lib, svg, 328); el.r4 = info(lib, svg, 346);
        return el;
      },
      frame(t, p, el) {
        const lam = V / p.f, k = 2 * Math.PI / lam, w = 2 * Math.PI * p.f * 0.4, ph = p.phi * Math.PI / 180;
        const s1 = [W / 2 - p.d / 2, 0.08], s2 = [W / 2 + p.d / 2, 0.08];
        for (const c of el.cells) {
          const a = Math.hypot(c.x - s1[0], c.y - s1[1]), b = Math.hypot(c.x - s2[0], c.y - s2[1]);
          const u = (Math.cos(k * a - w * t) + Math.cos(k * b - w * t + ph)) / 2;
          c.r.style.fill = u >= 0 ? 'var(--accent)' : 'var(--v-force)';
          c.r.style.fillOpacity = Math.abs(u).toFixed(2);
        }
        const P = [0.9, 0.7], r1 = Math.hypot(P[0] - s1[0], P[1] - s1[1]), r2 = Math.hypot(P[0] - s2[0], P[1] - s2[1]);
        const XY = q => [X0 + q[0] * PX, Y0 + q[1] * PX];
        el.s1.set(...XY(s1)); el.s2.set(...XY(s2)); el.pt.set(...XY(P));
        el.l1.set(...XY(s1), ...XY(P)); el.l2.set(...XY(s2), ...XY(P));
        const q = calc(lam, r2 - r1, p.phi);
        el.r1.set(8, 292, `λ = v/f = ${num(lam, 3)} м (v = 0,5 м/с)`);
        el.r2.set(8, 310, `Точка P: r₁ = ${num(r1, 3)} м; r₂ = ${num(r2, 3)} м`);
        el.r3.set(8, 328, `Δr = ${num(r2 - r1, 3)} м; N = ${num(q.N)}`);
        el.r4.set(8, 346, `У точці P: A_рез = ${num(q.amp)}·A, ${q.kind}`);
      }
    },
    example: p => {
      const lam = V / p.f, dr = lam, q = calc(lam, dr, p.phi);
      return {
        given: `f = ${fmt(p.f)} Гц; v = 0,5 м/с; Δr = λ; φ = ${fmt(p.phi)}°`,
        steps: [
          `λ = v/f = 0,5/${fmt(p.f)} = ${fmt(lam)} м`,
          `N = Δr/λ + φ/360° = 1 + ${fmt(p.phi)}/360 = ${fmt(q.N)}`,
          `A_рез = 2A·|cos(π·N)| = ${fmt(q.amp)}·A`
        ],
        answer: `${q.kind}; A_рез = ${fmt(q.amp)}·A`
      };
    },
    apply: {
      inputs: [
        { key: 'lam', label: 'Довжина хвилі λ', unit: 'м', min: 0.000000001, max: 100000, def: 0.2 },
        { key: 'dr', label: 'Різниця ходу Δr', unit: 'м', min: -100000, max: 100000, def: 0.4 },
        { key: 'phi', label: 'Різниця фаз джерел φ', unit: '°', min: -360, max: 360, def: 0, from: 'phi' }
      ],
      calc: v => {
        const q = calc(v.lam, v.dr, v.phi);
        return {
          warn: '',
          steps: [
            `Дано: λ = ${fmt(v.lam)} м; Δr = ${fmt(v.dr)} м; φ = ${fmt(v.phi)}°`,
            `Різниця ходу в довжинах хвиль: Δr/λ = ${fmt(v.dr / v.lam)}`,
            `N = Δr/λ + φ/360° = ${fmt(q.N)}`,
            `A_рез = 2A·|cos(π·N)| = ${fmt(q.amp)}·A`
          ],
          result: `Δr/λ = ${fmt(v.dr / v.lam)}; ${q.kind} (A_рез = ${fmt(q.amp)}·A)`
        };
      },
      assumptions: [
        'Принцип суперпозиції: зміщення середовища дорівнює алгебраїчній сумі зміщень окремих хвиль [1].',
        'Для двох хвиль однакової амплітуди з різницею фаз Φ результуюча амплітуда 2A·cos(Φ/2); у картці Φ = 2πN, знак відкинуто модулем [1].',
        'При синфазних джерелах максимуми відповідають різниці ходу mλ, мінімуми (m + ½)λ, де m ціле [2].'
      ],
      limits: [
        'Джерела мають бути когерентними (однакова частота, стала різниця фаз).',
        'У реальній воді амплітуда спадає з відстанню, а швидкість хвиль залежить від частоти й глибини; картка цього не враховує.',
        'Мітки «максимум» і «мінімум» присвоюються, якщо N відрізняється від цілого або півцілого не більш як на 0,02.'
      ],
      mistakes: [
        'Порівнюють відстані r₁ і r₂ замість їх різниці.',
        'Забувають про початкову різницю фаз джерел: при φ = 180° максимуми й мінімуми міняються місцями.',
        'Вважають, що в мінімумі енергія зникає: вона перерозподіляється в просторі.'
      ],
      refs: [
        { name: 'Амплітуда суми двох хвиль', value: '2A·cos(φ/2)', src: 1 },
        { name: 'Умова максимуму', value: 'Δr = mλ', src: 2 },
        { name: 'Умова мінімуму', value: 'Δr = (m + ½)λ', src: 2 }
      ]
    },
    quiz: [
      { q: 'Джерела синфазні, Δr = 2λ. Що спостерігається?', options: ['Мінімум', 'Максимум', 'Хвиля зникає всюди'], right: 1, why: 'Різниця ходу дорівнює цілому числу довжин хвиль [2].' },
      { q: 'Джерела синфазні, Δr = 1,5λ. Що спостерігається?', options: ['Мінімум', 'Максимум', 'Проміжне значення'], right: 0, why: 'Півціле число довжин хвиль дає мінімум [2].' },
      { q: 'Яка амплітуда суми двох однакових хвиль у фазі?', options: ['A', '2A', '0'], right: 1, why: '2A·cos(0) = 2A [1].' },
      { q: 'λ = 0,2 м, Δr = 0,3 м, φ = 180°. Що в точці?', options: ['Мінімум', 'Максимум'], right: 1, why: 'N = 1,5 + 0,5 = 2, отже максимум.' },
      { q: 'Що потрібно для стійкої інтерференційної картини?', options: ['Різні частоти', 'Когерентні джерела', 'Дуже велика амплітуда'], right: 1, why: 'Різниця фаз джерел має бути сталою.' }
    ],
    note: 'Лінії, де колір не змінюється й лишається блідим, є мінімумами: хвилі там приходять у протифазі.',
    related: ['fz-09-001', 'fz-09-004'],
    checked: '2026-12-22',
    sources: [{ author: 'William Moebs, Samuel J. Ling, Jeff Sanny', title: 'University Physics Volume 1, розд. 16.5 «Interference of Waves»', publisher: 'Houston: OpenStax', year: 2016, pages: 'Розд. 16.5, суперпозиція, рівняння 16.13', url: 'https://openstax.org/books/university-physics-volume-1/pages/16-5-interference-of-waves', accessed: '2026-12-22' }, { author: 'Samuel J. Ling, Jeff Sanny, William Moebs', title: 'University Physics Volume 3, розд. 3.2 «Mathematics of Interference»', publisher: 'Houston: OpenStax', year: 2016, pages: 'Розд. 3.2, рівняння 3.3–3.5', url: 'https://openstax.org/books/university-physics-volume-3/pages/3-2-mathematics-of-interference', accessed: '2026-12-22' }]
  });
})();
