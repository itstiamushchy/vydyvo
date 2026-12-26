/* Картка fz-20-002. Модель: плоска ґратка, нормальне падіння; d sin θ = kλ. */
(() => {
  const fmt = x => String(+(Math.abs(x) < 1e-12 ? 0 : x).toPrecision(4)).replace('.', ',').replace(/-/g, '−');
  const st = (o, s) => { Object.assign(o.el.style, s); return o; };
  const info = (lib, svg) => { const q = lib.text(svg, '', 'label'); q.el.style.fill = 'var(--text)'; q.el.style.fontSize = '13px'; return q; };
  const ln = (lib, svg, w, extra) => st(lib.path(svg, ''), Object.assign({ stroke: 'var(--text)', strokeWidth: String(w) }, extra || {}));
  const dot = (lib, svg, r, c) => st(lib.circle(svg, r), { fill: c });
  const rad = a => a * Math.PI / 180, deg = a => a * 180 / Math.PI;
  const col = l => l >= 380 && l <= 750 ? `hsl(${Math.round(270 * (750 - l) / 370)}, 90%, 50%)` : '#94a3b8';

  const kmax = (d, l) => Math.max(0, Math.ceil(d * 1000 / l - 1e-9) - 1);
  const calc = (d, l, k) => { const s = k * l / (d * 1000), ok = Math.abs(s) < 1 - 1e-12; return { s, ok, th: ok ? deg(Math.asin(s)) : null, m: kmax(d, l) }; };
  const steps = (d, l, k) => { const r = calc(d, l, k);
    return [r.ok ? `sin θ = kλ/d = ${fmt(r.s)}; θ = ${fmt(r.th)}°` : `kλ/d = ${fmt(r.s)} ≥ 1: такого максимуму немає`, `найбільший порядок (k < d/λ = ${fmt(d * 1000 / l)}): ${r.m}`]; };
  const answer = (d, l, k) => { const r = calc(d, l, k); return (r.ok ? `θ = ${fmt(r.th)}°` : `порядку ${fmt(k)} немає`) + `; найбільший порядок ${r.m}`; };

  VYDYVO.card({
    id: 'fz-20-002',
    title: 'Дифракційна ґратка',
    level: 3,
    tags: ['дифракційна ґратка', 'період', 'порядок максимуму', 'спектр', 'хвильова оптика'],
    desc: 'Багато однакових щілин дають різкі головні максимуми під певними кутами. Положення максимуму залежить від періоду ґратки та довжини хвилі.',
    formula: '<math display="block"><mi>d</mi><mi>sin</mi><mi>θ</mi><mo>=</mo><mi>k</mi><mi>λ</mi></math>',
    vars: [['d', 'період ґратки', 'мкм'], ['λ', 'довжина хвилі', 'нм'], ['k', 'порядок максимуму: 0, ±1, ±2, …', '—'], ['θ', 'кут максимуму', '°']],
    params: [
      { key: 'd', label: 'Період d', unit: 'мкм', min: 0.8, max: 5, step: 0.01, def: 1 },
      { key: 'l', label: 'Довжина хвилі λ', unit: 'нм', min: 380, max: 750, step: 5, def: 380 }
    ],
    anim: {
      view: [360, 300],
      setup(svg, lib) {
        const el = { g: [], rays: [], i: ln(lib, svg, 4) };
        for (let k = 0; k < 18; k++) el.g.push(ln(lib, svg, 5));
        for (let k = 0; k < 27; k++) el.rays.push({ l: ln(lib, svg, 2), d: [0, 1, 2].map(() => dot(lib, svg, 3.5, '#94a3b8')), t: info(lib, svg) });
        el.id = [0, 1, 2].map(() => dot(lib, svg, 3.5, '#94a3b8'));
        el.r1 = info(lib, svg); el.r2 = info(lib, svg);
        return el;
      },
      frame(t, p, el) {
        const c = col(p.l), O = [90, 130], R = 190, gap = 5 + 2.4 * p.d, m = kmax(p.d, p.l);
        el.g.forEach((q, k) => { const y = 130 + (k - 8.5) * gap; q.set(y > 6 && y < 254 ? [[90, y - gap * 0.3], [90, y + gap * 0.3]] : []); });
        el.i.set([[5, 130], O]); el.i.el.style.stroke = c;
        el.id.forEach((q, k) => { q.set(5 + 85 * ((t * 0.7 + k / 3) % 1), 130); q.el.style.fill = c; });
        el.rays.forEach((r, i) => {
          const k = i - 13, on = Math.abs(k) <= Math.min(m, 13);
          const th = on ? Math.asin(k * p.l / (p.d * 1000)) : 0, E = [O[0] + R * Math.cos(th), O[1] - R * Math.sin(th)];
          r.l.set(on ? [O, E] : []); r.l.el.style.stroke = c;
          r.d.forEach((q, j) => { const u = (t * 0.45 + j / 3) % 1; q.set(O[0] + (E[0] - O[0]) * u, O[1] + (E[1] - O[1]) * u); q.el.style.fill = c; q.el.style.opacity = on ? '1' : '0'; });
          r.t.set(E[0] + 6, E[1] + 4, on && m <= 6 ? `k=${k}` : '');
        });
        el.r1.set(8, 274, m >= 1 ? `θ(k = 1) = ${fmt(calc(p.d, p.l, 1).th)}°` : 'лише нульовий максимум');
        el.r2.set(8, 294, `найбільший порядок: ${m}`);
      }
    },
    example: p => ({ given: `d = ${fmt(p.d)} мкм; λ = ${fmt(p.l)} нм; k = 1`, steps: steps(p.d, p.l, 1), answer: answer(p.d, p.l, 1) }),
    apply: {
      inputs: [
        { key: 'd', label: 'Період d', unit: 'мкм', min: 0.001, max: 1e+6, def: 1, from: 'd' },
        { key: 'l', label: 'Довжина хвилі λ', unit: 'нм', min: 0.001, max: 1e+9, def: 380, from: 'l' },
        { key: 'k', label: 'Порядок k (ціле)', unit: '', min: 0, max: 1e+6, def: 1 }
      ],
      calc: v => { const k = Math.round(v.k); return { warn: k !== v.k ? 'Порядок має бути цілим: округлено.' : '', steps: [`Дано: d = ${fmt(v.d)} мкм; λ = ${fmt(v.l)} нм; k = ${k}`, ...steps(v.d, v.l, k)], result: answer(v.d, v.l, k) }; },
      assumptions: ['Умова головних максимумів d sin θ = kλ [1].', 'd = 1,00 мкм (10 000 штрихів/см) і λ = 380 нм — приклад 4.5 [1].'],
      limits: ['Падіння світла перпендикулярне до ґратки.', 'Яскравість порядків і ширину максимумів не показано.', 'Масштаб ґратки й колір умовні; межі повзунків умовні.'],
      mistakes: ['Беруть число штрихів замість періоду d.', 'Вважають порядків безліч, хоча sin θ не більший за 1.'],
      refs: [{ name: 'θ₁ для 380 нм, d = 1 мкм', value: '22,33°', src: 1 }, { name: 'θ₁ для 760 нм, d = 1 мкм', value: '49,46°', src: 1 }]
    },
    quiz: [
      { q: 'Ґратка 10 000 штрихів/см. Період d = ?', options: ['10 мкм', '1 мкм', '0,1 мкм'], right: 1, why: '1 см / 10 000 [1].' },
      { q: 'λ збільшили. Кут першого максимуму…', options: ['росте', 'спадає', 'не змінюється'], right: 0, why: 'sin θ = λ/d [1].' },
      { q: 'Яке світло в першому порядку відхиляється сильніше?', options: ['фіолетове', 'червоне', 'однаково'], right: 1, why: 'Довша хвиля — більший кут [1].' },
      { q: 'Максимум k = 0 спостерігається під кутом…', options: ['0°', '45°', '90°'], right: 0, why: 'sin θ = 0.' },
      { q: 'd = 1 мкм, λ = 380 нм. Найбільший порядок?', options: ['1', '2', '3'], right: 1, why: 'k < d/λ = 2,63.' }
    ],
    note: 'Збільшуйте d: з’являться нові порядки.',
    related: ['fz-20-001', 'fz-20-003'],
    checked: '2026-12-26',
    sources: [{ author: 'Samuel J. Ling, Jeff Sanny, William Moebs', title: 'University Physics Volume 3, розд. 4.4 «Diffraction Gratings»', publisher: 'Houston: OpenStax', year: 2016, pages: 'Розд. 4.4; приклад 4.5', url: 'https://openstax.org/books/university-physics-volume-3/pages/4-4-diffraction-gratings', accessed: '2026-12-26' }]
  });
})();
