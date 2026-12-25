/* Картка fz-18-003. Модель: ідеальні поляризатори; I = I0·cos²θ, I0 — інтенсивність після першого поляризатора. */
(() => {
  const fmt = x => String(+(Math.abs(x) < 1e-12 ? 0 : x).toPrecision(4)).replace('.', ',').replace(/-/g, '−');
  const sci = x => { if (x === 0) return '0'; const e = Math.floor(Math.log10(Math.abs(x))); return e >= -2 && e < 5 ? fmt(x) : `${fmt(x / 10 ** e)}·10^${String(e).replace('-', '−')}`; };
  const st = (o, s) => { Object.assign(o.el.style, s); return o; };
  const info = (lib, svg) => { const q = lib.text(svg, '', 'label'); q.el.style.fill = 'var(--text)'; q.el.style.fontSize = '13px'; return q; };
  const circ = (cx, cy, r) => { const pts = []; for (let a = 0; a <= 48; a++) pts.push([cx + r * Math.cos(a * Math.PI / 24), cy + r * Math.sin(a * Math.PI / 24)]); return pts; };
  const ln = (lib, svg, w, extra) => st(lib.path(svg, ''), Object.assign({ stroke: 'var(--text)', strokeWidth: String(w) }, extra || {}));
  const calc = (I, a) => { const c = Math.cos(a * Math.PI / 180); return { I: Math.abs(c) < 1e-12 ? 0 : I * c * c, k: Math.abs(c) < 1e-12 ? 0 : c * c }; };

  VYDYVO.card({
    id: 'fz-18-003',
    title: 'Поляризація й закон Малюса',
    level: 3,
    tags: ['поляризація', 'закон Малюса', 'поляризатор', 'аналізатор', 'інтенсивність'],
    desc: 'Інтенсивність поляризованого світла після аналізатора пропорційна квадрату косинуса кута між напрямком поляризації та віссю аналізатора. ' +
          'На картці світло проходить два поляризатори.',
    formula: '<math display="block"><mi>I</mi><mo>=</mo><msub><mi>I</mi><mn>0</mn></msub><msup><mi>cos</mi><mn>2</mn></msup><mi>θ</mi></math>',
    vars: [['I₀', 'інтенсивність поляризованого світла перед аналізатором', 'Вт/м²'], ['I', 'інтенсивність після аналізатора', 'Вт/м²'], ['θ', 'кут між поляризацією та віссю аналізатора', '°']],
    params: [
      { key: 'a', label: 'Кут аналізатора θ', unit: '°', min: 0, max: 180, step: 1, def: 45 },
      { key: 'I', label: 'Інтенсивність I₀', unit: 'Вт/м²', min: 0, max: 1000, step: 10, def: 150 }
    ],
    anim: {
      view: [360, 300],
      setup(svg, lib) {
        const el = {};
        const beam = w => ln(lib, svg, w);
        el.in = beam(26); el.mid = beam(26); el.out = beam(26);
        el.d1 = ln(lib, svg, 2); el.d2 = ln(lib, svg, 2);
        el.a1 = ln(lib, svg, 4); el.a2 = ln(lib, svg, 4);
        el.v1 = ln(lib, svg, 2); el.v2 = ln(lib, svg, 2);
        el.t1 = info(lib, svg); el.t2 = info(lib, svg); el.r1 = info(lib, svg); el.r2 = info(lib, svg);
        return el;
      },
      frame(t, p, el) {
        const c = calc(p.I, p.a), a = p.a * Math.PI / 180, q = p.I / 1000;
        const ell = x => { const pts = []; for (let i = 0; i <= 36; i++) pts.push([x + 24 * Math.cos(i * Math.PI / 18), 110 + 60 * Math.sin(i * Math.PI / 18)]); return pts; };
        el.in.set([[10, 110], [86, 110]]); el.mid.set([[134, 110], [226, 110]]); el.out.set([[274, 110], [350, 110]]);
        el.in.el.style.opacity = String(0.15 + 0.5 * q);
        el.mid.el.style.opacity = String(p.I ? 0.15 + 0.5 * q : 0.03);
        el.out.el.style.opacity = String(c.I ? 0.05 + 0.6 * c.I / 1000 + 0.1 * c.k : 0.03);
        el.d1.set(ell(110)); el.d2.set(ell(250));
        el.a1.set([[110, 62], [110, 158]]);
        const dx = 20 * Math.sin(a), dy = 50 * Math.cos(a);
        el.a2.set([[250 - dx, 110 + dy], [250 + dx, 110 - dy]]);
        const s = Math.sin(t * 5);
        el.v1.set([[180, 110 - 38 * s * Math.sqrt(q)], [180, 110 + 38 * s * Math.sqrt(q)]]);
        const amp = 38 * Math.sqrt(q) * Math.cos(a) * s;
        el.v2.set([[312 - amp * 0.4 * Math.sin(a), 110 + amp * Math.cos(a)], [312 + amp * 0.4 * Math.sin(a), 110 - amp * Math.cos(a)]]);
        el.t1.set(65, 195, 'поляризатор'); el.t2.set(215, 195, 'аналізатор');
        el.r1.set(8, 245, `I = ${sci(c.I)} Вт/м²`);
        el.r2.set(8, 268, `частка I/I₀ = ${fmt(c.k)}`);
      }
    },
    example: p => { const c = calc(p.I, p.a);
      return { given: `I₀ = ${fmt(p.I)} Вт/м²; θ = ${fmt(p.a)}°`, steps: [`cos²θ = ${fmt(c.k)}`, `I = I₀·cos²θ = ${sci(c.I)} Вт/м²`], answer: `I = ${sci(c.I)} Вт/м²` }; },
    apply: {
      inputs: [
        { key: 'I', label: 'Інтенсивність I₀', unit: 'Вт/м²', min: 0, max: 1e+15, def: 150, from: 'I' },
        { key: 'a', label: 'Кут θ', unit: '°', min: 0, max: 360, def: 45, from: 'a' }
      ],
      calc: v => { const c = calc(v.I, v.a);
        return { warn: '', steps: [`Дано: I₀ = ${sci(v.I)} Вт/м²; θ = ${fmt(v.a)}°`, `cos²θ = ${fmt(c.k)}`, `I = I₀·cos²θ = ${sci(c.I)} Вт/м²`], result: `I = ${sci(c.I)} Вт/м²` }; },
      assumptions: [
        'I = I₀ cos²θ [1].',
        'I₀ — інтенсивність уже поляризованого світла після першого поляризатора [1].',
        'Значення I₀: 150 (задача 66), 1000 Вт/м² (задача 67) [2].',
        'Початковий кут 45° — приклад 1.7 [1].'
      ],
      limits: ['Поляризатори ідеальні: без поглинання вздовж осі.', 'Яскравість променів, розмах і темп коливань на рисунку умовні.'],
      mistakes: ['Беруть cos θ замість cos² θ.', 'Застосовують формулу з I₀ неполяризованого світла, не врахувавши перший поляризатор.'],
      refs: [{ name: 'Кут для I = 0,1·I₀', value: '71,6°', src: 1 }]
    },
    quiz: [
      { q: 'θ = 90°. I = ?', options: ['I₀', '0', 'I₀/2'], right: 1, why: 'cos 90° = 0 [1].' },
      { q: 'θ = 60°. I/I₀ = ?', options: ['0,5', '0,25', '0,87'], right: 1, why: 'cos²60° = 0,25.' },
      { q: 'θ = 45°. I/I₀ = ?', options: ['0,5', '0,71', '1'], right: 0, why: 'cos²45° = 0,5 [1].' },
      { q: 'θ = 180°. I = ?', options: ['0', 'I₀', 'I₀/2'], right: 1, why: 'cos²180° = 1.' },
      { q: 'Поляризація можлива для хвиль…', options: ['поздовжніх', 'поперечних', 'будь-яких'], right: 1, why: 'Напрям коливань має бути поперечним [1].' }
    ],
    note: 'Поверніть аналізатор на 90°: світло за ним зникне.',
    related: ['fz-18-001', 'fz-18-002'],
    checked: '2026-12-25',
    sources: [{ author: 'Samuel J. Ling, Jeff Sanny, William Moebs', title: 'University Physics Volume 3, розд. 1.7 «Polarization»', publisher: 'Houston: OpenStax', year: 2016, pages: 'Розд. 1.7, закон Малюса; приклад 1.7', url: 'https://openstax.org/books/university-physics-volume-3/pages/1-7-polarization', accessed: '2026-12-25' }, { author: 'Samuel J. Ling, Jeff Sanny, William Moebs', title: 'University Physics Volume 3, розд. 1 «Problems»', publisher: 'Houston: OpenStax', year: 2016, pages: 'Задачі 66, 67', url: 'https://openstax.org/books/university-physics-volume-3/pages/1-problems', accessed: '2026-12-25' }]
  });
})();
