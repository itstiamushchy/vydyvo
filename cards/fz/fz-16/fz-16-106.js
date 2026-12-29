/* Картка fz-16-106. Модель: F ∝ B²v, P ∝ B²f² (тонка пластина); лише пропорції. Вплив прорізів показано якісно. */
(() => {
  const fmt = x => String(+(Math.abs(x) < 1e-9 ? 0 : x).toPrecision(4)).replace('.', ',').replace(/-/g, '−');
  const st = (o, s) => { Object.assign(o.el.style, s); return o; };
  const info = (lib, svg) => { const q = lib.text(svg, '', 'label'); q.el.style.fill = 'var(--text)'; q.el.style.fontSize = '13px'; return q; };
  const cap = (lib, svg, s, x, y) => { const q = lib.text(svg, s, 'muted-label'); q.set(x, y, s); return q; };
  const ln = (lib, svg, c, w, extra) => st(lib.path(svg, ''), Object.assign({ stroke: c, strokeWidth: String(w), fill: 'none' }, extra || {}));
  const dot = (lib, svg, r, c) => st(lib.circle(svg, r), { fill: c });
  const ring = (cx, cy, r, n) => { const a = []; for (let i = 0; i <= (n || 40); i++) { const f = i * 2 * Math.PI / (n || 40); a.push([cx + r * Math.cos(f), cy + r * Math.sin(f)]); } return a; };

  const ratios = (kb, kv, kf) => ({ F: kb * kb * kv, P: kb * kb * kf * kf });
  const steps = (kb, kv, kf) => { const q = ratios(kb, kv, kf); return [
    `F₂/F₁ = (B₂/B₁)²·(v₂/v₁) = ${fmt(kb)}²·${fmt(kv)} = ${fmt(q.F)}`,
    `P₂/P₁ = (B₂/B₁)²·(f₂/f₁)² = ${fmt(kb)}²·${fmt(kf)}² = ${fmt(q.P)}`]; };
  const answer = (kb, kv, kf) => { const q = ratios(kb, kv, kf); return `сила гальмування ×${fmt(q.F)}; потужність нагріву ×${fmt(q.P)}`; };

  VYDYVO.card({
    id: 'fz-16-106',
    title: 'Вихрові струми',
    level: 2,
    tags: ['вихрові струми', 'струми Фуко', 'магнітне гальмування', 'індукційний нагрів'],
    desc: 'Змінний магнітний потік наводить у суцільному металі замкнені вихрові струми. Вони гальмують пластину між полюсами та гріють деталь в індукторі. Прорізи розривають великі контури струму, тому гальмування слабшає. Межі: лише пропорції для тонкої пластини, не абсолютний розрахунок.',
    formula: '<math display="block"><mtable><mtr><mtd><mi>F</mi><mo>∝</mo><msup><mi>B</mi><mn>2</mn></msup><mi>v</mi></mtd></mtr><mtr><mtd><mi>P</mi><mo>∝</mo><msup><mi>B</mi><mn>2</mn></msup><msup><mi>f</mi><mn>2</mn></msup></mtd></mtr></mtable></math>',
    vars: [['F', 'сила гальмування', 'Н'], ['P', 'потужність нагрівання', 'Вт'], ['B', 'магнітна індукція', 'Тл'], ['v', 'швидкість пластини', 'м/с'], ['f', 'частота поля', 'Гц']],
    params: [
      { key: 'B', label: 'Індукція B (× базової)', unit: 'разів', min: 0.5, max: 2, step: 0.25, def: 1 },
      { key: 'v', label: 'Швидкість v (× базової)', unit: 'разів', min: 0.5, max: 2, step: 0.25, def: 1 },
      { key: 'n', label: 'Прорізи в пластині', unit: 'шт.', min: 0, max: 6, step: 1, def: 0 },
      { key: 'f', label: 'Частота f (× базової)', unit: 'разів', min: 0.5, max: 3, step: 0.25, def: 1 }
    ],
    anim: {
      view: [360, 440],
      setup(svg, lib) {
        const el = { sl: [], e: [] };
        el.mag = ln(lib, svg, '#a855f7', 1.5, { fill: 'rgba(168,85,247,.18)' });
        el.rod = ln(lib, svg, 'var(--muted)', 2);
        el.pl = ln(lib, svg, '#b45309', 2, { fill: 'rgba(217,119,6,.45)' });
        for (let i = 0; i < 6; i++) el.sl.push(ln(lib, svg, 'var(--bg)', 4));
        for (let i = 0; i < 7; i++) el.e.push(ln(lib, svg, '#dc2626', 1.5));
        cap(lib, svg, 'полюси магніту (поле B)', 210, 120);
        el.part = ln(lib, svg, '#b45309', 2);
        el.coil = []; for (let i = 0; i < 6; i++) el.coil.push(ln(lib, svg, '#2563eb', 4));
        cap(lib, svg, 'деталь в індукторі', 210, 300);
        el.r1 = info(lib, svg); el.r2 = info(lib, svg); el.r3 = info(lib, svg);
        return el;
      },
      frame(t, p, el) {
        const c = t % 8, k = 0.45 * p.B * p.B / (1 + p.n), a = 0.7 * Math.exp(-k * c), th = a * Math.cos(2.6 * p.v * c);
        el.mag.set([[60, 120], [160, 120], [160, 190], [60, 190], [60, 120]]);
        const px = 110, py = 20, L = 135, cx = px + L * Math.sin(th), cy = py + L * Math.cos(th);
        const R = (dx, dy) => [cx + dx * Math.cos(th) + dy * Math.sin(th), cy - dx * Math.sin(th) + dy * Math.cos(th)];
        el.rod.set([[px, py], R(0, -30)]);
        el.pl.set([R(-35, -30), R(35, -30), R(35, 30), R(-35, 30), R(-35, -30)]);
        el.sl.forEach((s, i) => { const on = i < p.n; s.el.style.display = on ? '' : 'none'; if (on) { const x = -35 + (i + 1) * 70 / (p.n + 1); s.set([R(x, -16), R(x, 31)]); } });
        const spd = Math.abs(a * Math.sin(2.6 * p.v * c)), inF = Math.abs(cx - 110) < 80;
        el.e.forEach((e, i) => { const on = i <= p.n, w = 70 / (p.n + 1), x = -35 + (i + 0.5) * w; e.el.style.display = on && inF ? '' : 'none'; if (on) { const rx = Math.max(2, w / 2 - 4), pts = []; for (let q = 0; q <= 24; q++) { const f = q / 24 * 2 * Math.PI; pts.push(R(x + rx * Math.cos(f), 7 + 17 * Math.sin(f))); } e.set(pts); e.el.style.opacity = String(Math.min(1, spd * 2.2 * p.B)); } });
        const heat = Math.min(1, p.B * p.B * p.f * p.f / 9), hk = heat * Math.min(1, c / 3);
        el.part.set([[70, 290], [150, 290], [150, 330], [70, 330], [70, 290]]);
        el.part.el.style.fill = `rgba(220,38,38,${(0.1 + 0.9 * hk).toFixed(2)})`;
        el.coil.forEach((q, i) => { const x = 62 + i * 18, ph = Math.sin(6 * p.f * t); q.set([[x, 274], [x + 6, 346]]); q.el.style.opacity = String(0.45 + 0.4 * Math.abs(ph) * Math.min(1, p.B)); });
        const Fr = p.B * p.B * p.v, Pr = p.B * p.B * p.f * p.f;
        el.r1.set(8, 376, `F = ×${fmt(+Fr.toFixed(3))} від базової (суцільна пластина)`);
        el.r2.set(8, 398, `P = ×${fmt(+Pr.toFixed(3))} від базової`);
        el.r3.set(8, 424, p.n ? `прорізів: ${p.n} — гальмує слабше` : 'без прорізів — гальмує найсильніше');
      }
    },
    example: p => ({ given: `B₂ = ${fmt(p.B)}·B₁; v₂ = ${fmt(p.v)}·v₁; f₂ = ${fmt(p.f)}·f₁`, steps: steps(p.B, p.v, p.f), answer: answer(p.B, p.v, p.f) }),
    apply: {
      inputs: [
        { key: 'B', label: 'B₂/B₁ (у скільки разів змінили B)', unit: 'разів', min: 0, max: 1e+6, def: 2, from: 'B' },
        { key: 'v', label: 'v₂/v₁', unit: 'разів', min: 0, max: 1e+6, def: 1, from: 'v' },
        { key: 'f', label: 'f₂/f₁', unit: 'разів', min: 0, max: 1e+6, def: 1, from: 'f' }
      ],
      calc: v => ({ warn: '', steps: [`Дано: B₂/B₁ = ${fmt(v.B)}; v₂/v₁ = ${fmt(v.v)}; f₂/f₁ = ${fmt(v.f)}`, ...steps(v.B, v.v, v.f)], result: answer(v.B, v.v, v.f) }),
      assumptions: ['F ∝ B²v: у моделі стрижня на рейках сила F = B²l²v/R [1].', 'P ∝ B²f²: амплітуда ЕРС ε₀ = NBAω [2], ω = 2πf, потужність P = ε²/R [1].', 'Прорізи обмежують контури вихрових струмів і зменшують гальмування [3].', 'Затухання маятника та нагрів в анімації якісні.'],
      limits: ['Лише відношення, не абсолютні значення.', 'Тонка пластина: власне поле вихрових струмів не враховано.', 'Залежність опору від температури та вплив феромагнетизму не враховано.'],
      mistakes: ['Вважають, що гальмування пропорційне B, а не B².', 'Очікують гальмування нерухомої пластини в сталому полі.'],
      refs: [{ name: 'Прорізи', value: 'гальмування значно слабше', src: 3 }, { name: 'Індукційна плита', value: 'змінне поле гріє дно посуду', src: 3 }]
    },
    quiz: [
      { q: 'B збільшили вдвічі. Сила гальмування…', options: ['×2', '×4', '×0,5'], right: 1, why: 'F ∝ B².' },
      { q: 'Пластина нерухома в сталому полі. Гальмівна сила…', options: ['нульова', 'максимальна'], right: 0, why: 'F ∝ v.' },
      { q: 'Навіщо прорізи?', options: ['щоб зменшити вихрові струми', 'щоб збільшити поле'], right: 0, why: 'Вони обмежують контури струму [3].' },
      { q: 'Частоту поля подвоїли. Потужність нагріву (тонка пластина)…', options: ['×2', '×4'], right: 1, why: 'P ∝ f².' },
      { q: 'Де використовують вихрові струми?', options: ['індукційна плита', 'лампа розжарення'], right: 0, why: 'Змінне поле гріє дно посуду [3].' }
    ],
    related: ['fz-16-003', 'fz-16-004'],
    checked: '2026-12-27',
    sources: [{ author: 'William Moebs, Samuel J. Ling, Jeff Sanny', title: 'University Physics Volume 2, розд. 13.3 «Motional Emf»', publisher: 'Houston: OpenStax', year: 2016, pages: 'Рівняння 13.5–13.7', url: 'https://openstax.org/books/university-physics-volume-2/pages/13-3-motional-emf', accessed: '2026-12-27' }, { author: 'William Moebs, Samuel J. Ling, Jeff Sanny', title: 'University Physics Volume 2, розд. 13.6 «Electric Generators and Back Emf»', publisher: 'Houston: OpenStax', year: 2016, pages: 'Рівняння 13.16', url: 'https://openstax.org/books/university-physics-volume-2/pages/13-6-electric-generators-and-back-emf', accessed: '2026-12-27' }, { author: 'William Moebs, Samuel J. Ling, Jeff Sanny', title: 'University Physics Volume 2, розд. 13.5 «Eddy Currents»', publisher: 'Houston: OpenStax', year: 2016, pages: 'Вихрові струми', url: 'https://openstax.org/books/university-physics-volume-2/pages/13-5-eddy-currents', accessed: '2026-12-27' }]
  });
})();
