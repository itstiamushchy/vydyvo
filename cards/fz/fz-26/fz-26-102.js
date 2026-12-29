/* Картка fz-26-102. Модель: I1·w1 = I2·w2, зовнішній момент нульовий; I = I0 + 2·m·r². */
(() => {
  const fmt = x => String(+(Math.abs(x) < 1e-9 ? 0 : x).toPrecision(4)).replace('.', ',').replace(/-/g, '−');
  const st = (o, s) => { Object.assign(o.el.style, s); return o; };
  const info = (lib, svg) => { const q = lib.text(svg, '', 'label'); q.el.style.fill = 'var(--text)'; q.el.style.fontSize = '13px'; return q; };
  const cap = (lib, svg, s, x, y) => { const q = lib.text(svg, s, 'muted-label'); q.set(x, y, s); return q; };
  const ln = (lib, svg, c, w, extra) => st(lib.path(svg, ''), Object.assign({ stroke: c, strokeWidth: String(w), fill: 'none' }, extra || {}));
  const dot = (lib, svg, r, c) => st(lib.circle(svg, r), { fill: c });
  const ring = (cx, cy, r, n) => { const a = []; for (let i = 0; i <= (n || 40); i++) { const f = i * 2 * Math.PI / (n || 40); a.push([cx + r * Math.cos(f), cy + r * Math.sin(f)]); } return a; };

  const I0 = 0.363;
  const Ik = (m, r) => I0 + 2 * m * r * r;
  const solve = (I1, w1, I2) => { const w2 = I1 * w1 / I2, E1 = I1 * w1 * w1 / 2, E2 = I2 * w2 * w2 / 2; return { w2, E1, E2, dE: E2 - E1, L: I1 * w1 }; };
  const steps = (I1, w1, I2) => { const q = solve(I1, w1, I2); return [
    `Момент імпульсу: L = I₁ω₁ = ${fmt(q.L)} кг·м²/с`,
    `ω₂ = I₁ω₁/I₂ = ${fmt(q.w2)} рад/с`,
    `E₁ = I₁ω₁²/2 = ${fmt(q.E1)} Дж; E₂ = I₂ω₂²/2 = ${fmt(q.E2)} Дж`,
    `ΔE = E₂ − E₁ = ${fmt(q.dE)} Дж`]; };
  const answer = (I1, w1, I2) => { const q = solve(I1, w1, I2); return `ω₂ = ${fmt(q.w2)} рад/с; ΔE = ${fmt(q.dE)} Дж`; };

  VYDYVO.card({
    id: 'fz-26-102',
    title: 'Збереження моменту імпульсу',
    level: 2,
    tags: ['момент імпульсу', 'фігурист', 'закон збереження', 'обертання', 'енергія обертання'],
    desc: 'Якщо зовнішній момент сил дорівнює нулю, добуток Iω не змінюється. Фігурист, притискаючи руки, зменшує момент інерції й тому обертається швидше; кінетична енергія зростає за рахунок роботи його м’язів. Межі: зовнішній момент нульовий, тертя об лід немає.',
    formula: '<math display="block"><msub><mi>I</mi><mn>1</mn></msub><msub><mi>ω</mi><mn>1</mn></msub><mo>=</mo><msub><mi>I</mi><mn>2</mn></msub><msub><mi>ω</mi><mn>2</mn></msub><mo>,</mo><mspace width="1em"/><mi>E</mi><mo>=</mo><mfrac><mrow><mi>I</mi><msup><mi>ω</mi><mn>2</mn></msup></mrow><mn>2</mn></mfrac></math>',
    vars: [['I₁, I₂', 'моменти інерції до й після', 'кг·м²'], ['ω₁, ω₂', 'кутові швидкості до й після', 'рад/с'], ['L', 'момент імпульсу Iω', 'кг·м²/с'], ['ΔE', 'зміна кінетичної енергії', 'Дж']],
    params: [
      { key: 'r', label: 'Відстань вантажів від осі (руки розведені)', unit: 'м', min: 0.2, max: 0.9, step: 0.05, def: 0.8 },
      { key: 'm', label: 'Маса кожного вантажу', unit: 'кг', min: 0, max: 5, step: 0.5, def: 2 },
      { key: 'w', label: 'Початкова кутова швидкість ω₁', unit: 'рад/с', min: 1, max: 8, step: 0.5, def: 3 }
    ],
    anim: {
      view: [360, 388],
      setup(svg, lib) {
        const el = { last: 0, phi: 0 };
        el.path = ln(lib, svg, 'var(--muted)', 1, { strokeDasharray: '4 4' });
        el.arm = ln(lib, svg, 'var(--accent)', 6);
        el.body = dot(lib, svg, 20, 'var(--accent)'); el.nose = dot(lib, svg, 6, '#f97316');
        el.m1 = dot(lib, svg, 9, '#64748b'); el.m2 = dot(lib, svg, 9, '#64748b');
        cap(lib, svg, 'вид згори', 8, 16);
        ln(lib, svg, 'var(--text)', 1).set([[30, 340], [330, 340]]);
        el.bL = ln(lib, svg, 'none', 0, { fill: '#22c55e' }); el.bE = ln(lib, svg, 'none', 0, { fill: '#f97316' });
        cap(lib, svg, 'L', 110, 356); cap(lib, svg, 'E', 240, 356);
        el.vL = info(lib, svg); el.vE = info(lib, svg); el.r = info(lib, svg);
        return el;
      },
      frame(t, p, el) {
        const c = t % 8, u = c < 2 ? 0 : c < 3 ? c - 2 : c < 5.5 ? 1 : c < 6.5 ? 6.5 - c : 0;
        const r = p.r + (0.15 - p.r) * u, I1 = Ik(p.m, p.r), I = Ik(p.m, r), w = I1 * p.w / I;
        let dt = t - el.last; if (dt < 0 || dt > 0.2) dt = 0; el.last = t; el.phi += w * dt * 0.5;
        const cx = 180, cy = 120, k = 105, x = Math.cos(el.phi) * r * k, y = Math.sin(el.phi) * r * k;
        el.path.set(ring(cx, cy, r * k));
        el.arm.set([[cx - x, cy - y], [cx + x, cy + y]]);
        el.body.set(cx, cy); el.nose.set(cx - 14 * Math.sin(el.phi), cy + 14 * Math.cos(el.phi));
        const rm = 4 + 1.4 * p.m; el.m1.el.setAttribute('r', rm); el.m2.el.setAttribute('r', rm);
        el.m1.set(cx + x, cy + y); el.m2.set(cx - x, cy - y);
        const L = I1 * p.w, E = I * w * w / 2, Emax = L * L / (2 * Ik(p.m, 0.15));
        const bar = (o, x0, h) => o.set([[x0, 340], [x0, 340 - h], [x0 + 46, 340 - h], [x0 + 46, 340], [x0, 340]]);
        bar(el.bL, 90, 60); bar(el.bE, 220, 100 * E / Emax);
        el.vL.set(60, 373, `L = ${fmt(+L.toFixed(2))} кг·м²/с`); el.vE.set(218, 373, `E = ${fmt(+E.toFixed(1))} Дж`);
        el.r.set(8, 232, `I = ${fmt(+I.toFixed(3))} кг·м²; ω = ${fmt(+w.toFixed(2))} рад/с`);
      }
    },
    example: p => { const I1 = Ik(p.m, p.r), I2 = Ik(p.m, 0.15); return { given: `вантажі по ${fmt(p.m)} кг з r = ${fmt(p.r)} м переносять на 0,15 м; ω₁ = ${fmt(p.w)} рад/с`, steps: [`I₁ = 0,363 + 2mr² = ${fmt(I1)} кг·м²; I₂ = ${fmt(I2)} кг·м²`, ...steps(I1, p.w, I2)], answer: answer(I1, p.w, I2) }; },
    apply: {
      inputs: [
        { key: 'I1', label: 'Момент інерції I₁', unit: 'кг·м²', min: 1e-9, max: 1e+12, def: 2.34 },
        { key: 'w1', label: 'Кутова швидкість ω₁', unit: 'рад/с', min: 0, max: 1e+9, def: 5.027 },
        { key: 'I2', label: 'Момент інерції I₂', unit: 'кг·м²', min: 1e-9, max: 1e+12, def: 0.363 }
      ],
      calc: v => ({ warn: '', steps: [`Дано: I₁ = ${fmt(v.I1)} кг·м²; ω₁ = ${fmt(v.w1)} рад/с; I₂ = ${fmt(v.I2)} кг·м²`, ...steps(v.I1, v.w1, v.I2)], result: answer(v.I1, v.w1, v.I2) }),
      assumptions: ['За нульового зовнішнього моменту L = const [1].', 'I₁ = 2,34 кг·м², I₂ = 0,363 кг·м², ω₁ = 0,8 об/с = 5,027 рад/с — приклад з фігуристкою [2].', 'На рисунку: тіло з притиснутими руками I₀ = 0,363 кг·м² [2]; два вантажі як матеріальні точки: I = I₀ + 2mr².'],
      limits: ['Зовнішній момент сил дорівнює нулю.', 'Власна зміна I рук не врахована — лише вантажів.', 'Обертання на рисунку показано вдвічі повільніше.'],
      mistakes: ['Вважають, що кінетична енергія теж зберігається.', 'Підставляють оберти за секунду в E = Iω²/2 без переведення в рад/с.'],
      refs: [{ name: 'Фігуристка: ω₂', value: '≈ 5,16 об/с', src: 2 }, { name: 'Енергія до та після', value: '≈ 29,6 Дж → 191 Дж', src: 2 }]
    },
    quiz: [
      { q: 'I зменшили вдвічі. ω…', options: ['не зміниться', 'зросте вдвічі', 'зменшиться вдвічі'], right: 1, why: 'Iω = const.' },
      { q: 'При цьому кінетична енергія…', options: ['не зміниться', 'зросте вдвічі', 'зросте вчетверо'], right: 1, why: 'E = L²/(2I).' },
      { q: 'Звідки додаткова енергія?', options: ['робота м’язів', 'сила тяжіння', 'тертя'], right: 0, why: 'Фігурист виконує роботу, стягуючи руки [1].' },
      { q: 'L зберігається, якщо…', options: ['немає зовнішнього моменту сил', 'немає внутрішніх сил'], right: 0, why: 'Умова закону [1].' },
      { q: 'I₁ω₁ = 6, I₂ = 2. ω₂?', options: ['3', '12', '4'], right: 0, why: '6/2.' }
    ],
    related: ['fz-05-001', 'fz-06-002'],
    checked: '2026-12-27',
    sources: [{ author: 'William Moebs, Samuel J. Ling, Jeff Sanny', title: 'University Physics Volume 1, розд. 11.3 «Conservation of Angular Momentum»', publisher: 'Houston: OpenStax', year: 2016, pages: 'Рівняння 11.10, рис. 11.14', url: 'https://openstax.org/books/university-physics-volume-1/pages/11-3-conservation-of-angular-momentum', accessed: '2026-12-27' }, { author: 'Paul Peter Urone, Roger Hinrichs', title: 'College Physics 2e, розд. 10.5 «Angular Momentum and Its Conservation»', publisher: 'Houston: OpenStax', year: 2022, pages: 'Приклад 10.14', url: 'https://openstax.org/books/college-physics-2e/pages/10-5-angular-momentum-and-its-conservation', accessed: '2026-12-27' }]
  });
})();
