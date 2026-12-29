/* Картка fz-19-109. Модель: ступінчасте волокно, NA = √(n1² − n2²), t = L·n1/c. Витік на вигині якісний. */
(() => {
  const fmt = x => String(+(Math.abs(x) < 1e-9 ? 0 : x).toPrecision(4)).replace('.', ',').replace(/-/g, '−');
  const st = (o, s) => { Object.assign(o.el.style, s); return o; };
  const info = (lib, svg) => { const q = lib.text(svg, '', 'label'); q.el.style.fill = 'var(--text)'; q.el.style.fontSize = '13px'; return q; };
  const cap = (lib, svg, s, x, y) => { const q = lib.text(svg, s, 'muted-label'); q.set(x, y, s); return q; };
  const ln = (lib, svg, c, w, extra) => st(lib.path(svg, ''), Object.assign({ stroke: c, strokeWidth: String(w), fill: 'none' }, extra || {}));
  const dot = (lib, svg, r, c) => st(lib.circle(svg, r), { fill: c });
  const ring = (cx, cy, r, n) => { const a = []; for (let i = 0; i <= (n || 40); i++) { const f = i * 2 * Math.PI / (n || 40); a.push([cx + r * Math.cos(f), cy + r * Math.sin(f)]); } return a; };
  const sci = x => x !== 0 && (Math.abs(x) >= 1e5 || Math.abs(x) < 1e-3) ? x.toExponential(3).replace('.', ',').replace('e+', '·10^').replace('e-', '·10^−') : fmt(x);
  const rng = seed => () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const C = 299792458;
  const na = (n1, n2) => Math.sqrt(n1 * n1 - n2 * n2);
  const solve = (n1, n2, L) => n2 < n1 ? { ok: true, tc: Math.asin(n2 / n1) * 180 / Math.PI, na: na(n1, n2), th: na(n1, n2) >= 1 ? 90 : Math.asin(na(n1, n2)) * 180 / Math.PI, t: L * 1000 * n1 / C * 1e6 } : { ok: false, t: L * 1000 * n1 / C * 1e6 };
  const steps = (n1, n2, L) => { const q = solve(n1, n2, L); if (!q.ok) return ['n₂ ≥ n₁: повного внутрішнього відбиття немає']; return [`θ_c = arcsin(n₂/n₁) = arcsin(${fmt(n2)}/${fmt(n1)}) = ${fmt(q.tc)}°`, `NA = √(n₁² − n₂²) = ${fmt(q.na)}; θ_max = arcsin NA = ${fmt(q.th)}°`, `t = L·n₁/c = ${fmt(L)}·10³·${fmt(n1)}/299 792 458 = ${fmt(q.t)} мкс`]; };
  const answer = (n1, n2, L) => { const q = solve(n1, n2, L); return q.ok ? `θ_c = ${fmt(q.tc)}°; NA = ${fmt(q.na)}; t = ${fmt(q.t)} мкс` : 'світло не утримується в осерді'; };

  VYDYVO.card({
    id: 'fz-19-109',
    title: 'Оптичне волокно',
    level: 2,
    tags: ['оптоволокно', 'повне внутрішнє відбиття', 'числова апертура', 'зв’язок'],
    desc: 'Світло біжить осердям волокна, багаторазово повністю відбиваючись від межі з оболонкою, у якої менший показник заломлення. Під завеликим кутом входу або на крутому вигині світло витікає. Межі: ступінчасте волокно, промені в площині осі.',
    formula: '<math display="block"><mtable><mtr><mtd><mi>NA</mi><mo>=</mo><msqrt><msubsup><mi>n</mi><mn>1</mn><mn>2</mn></msubsup><mo>−</mo><msubsup><mi>n</mi><mn>2</mn><mn>2</mn></msubsup></msqrt></mtd></mtr><mtr><mtd><mi>t</mi><mo>=</mo><mfrac><mrow><mi>L</mi><msub><mi>n</mi><mn>1</mn></msub></mrow><mi>c</mi></mfrac></mtd></mtr></mtable></math>',
    vars: [['n₁, n₂', 'показники заломлення осердя та оболонки', ''], ['NA', 'числова апертура', ''], ['L', 'довжина волокна', 'м'], ['t', 'час проходження вздовж осі', 'с']],
    params: [
      { key: 'n1', label: 'n осердя', unit: '', min: 1.45, max: 1.6, step: 0.01, def: 1.52 },
      { key: 'n2', label: 'n оболонки', unit: '', min: 1.35, max: 1.5, step: 0.01, def: 1.49 },
      { key: 'a', label: 'Кут входу', unit: '°', min: 0, max: 40, step: 1, def: 12 },
      { key: 'R', label: 'Радіус вигину (умовний)', unit: '', min: 1, max: 10, step: 1, def: 8 }
    ],
    anim: {
      view: [360, 380],
      setup(svg, lib) {
        const el = {};
        el.cl = ln(lib, svg, 'rgba(37,99,235,.15)', 56); el.co = ln(lib, svg, 'rgba(37,99,235,.3)', 30);
        el.ray = ln(lib, svg, '#dc2626', 2); el.leak = ln(lib, svg, '#f59e0b', 2, { strokeDasharray: '5 4' }); el.p = dot(lib, svg, 5, '#f59e0b');
        cap(lib, svg, 'осердя n₁, оболонка n₂', 8, 20);
        el.r1 = info(lib, svg); el.r2 = info(lib, svg); el.r3 = info(lib, svg);
        return el;
      },
      frame(t, p, el) {
        const rad = 40 + p.R * 12, x0 = 20, xb = 320 - rad, y0 = 80, cy = y0 + rad, pt = s => { const len = xb - x0; if (s <= len) return [x0 + s, y0, 0, 1]; const f = (s - len) / rad; if (f <= Math.PI / 2) return [xb + rad * Math.sin(f), cy - rad * Math.cos(f), -Math.sin(f), Math.cos(f)]; return [xb + rad, cy + (f - Math.PI / 2) * rad, -1, 0]; };
        const total = xb - x0 + rad * Math.PI / 2 + Math.max(0, 260 - cy);
        const axis = []; for (let i = 0; i <= 100; i++) { const q = pt(total * i / 100); axis.push([q[0], q[1]]); } el.cl.set(axis); el.co.set(axis);
        const ok = p.n2 < p.n1, inside = Math.asin(Math.sin(p.a * Math.PI / 180) / p.n1), held = ok && Math.sin(p.a * Math.PI / 180) <= na(p.n1, p.n2) + 1e-9, tight = p.R <= 3;
        const half = 15, step = inside > 0.001 ? 2 * half / Math.tan(inside) : 1e9;
        const off = s => { if (inside <= 0.001) return 0; const u = ((s / step + 0.5) % 2 + 2) % 2; return u < 1 ? (u - 0.5) * 2 * half : (1.5 - u) * 2 * half; };
        const at = (s, o) => { const q = pt(s); return [q[0] - q[2] * 0 + (-q[2]) * 0 + q[2] * o, q[1] + q[3] * o]; };
        let end = total;
        if (!held) end = Math.min(total, inside > 0.001 ? step / 2 : total);
        else if (tight) end = Math.min(total, xb - x0 + rad * Math.PI / 4);
        const ray = []; for (let i = 0; i <= 300; i++) { const s = end * i / 300; ray.push(at(s, off(s))); } el.ray.set(ray);
        if (end < total) { const A = ray[300], B = ray[292]; const dx = A[0] - B[0], dy = A[1] - B[1], u = 70 / Math.hypot(dx, dy || 1); el.leak.set([A, [A[0] + dx * u, A[1] + dy * u]]); } else el.leak.set([]);
        const s = (t % 3) / 3 * end, P = at(s, off(s)); el.p.set(P[0], P[1]);
        el.r1.set(8, 306, ok ? `NA = ${fmt(+na(p.n1, p.n2).toFixed(3))}; θ_max = ${fmt(+solve(p.n1, p.n2, 0).th.toFixed(1))}°` : 'n₂ ≥ n₁: відбиття неповне');
        el.r2.set(8, 332, !held ? 'кут завеликий: світло виходить в оболонку' : tight ? 'крутий вигин: частина світла витікає' : 'світло утримується в осерді');
        el.r3.set(8, 358, `t на 1 км = ${fmt(+(1000 * p.n1 / C * 1e6).toFixed(2))} мкс`);
      }
    },
    example: p => ({ given: `n₁ = ${fmt(p.n1)}; n₂ = ${fmt(p.n2)}; L = 1 км`, steps: steps(p.n1, p.n2, 1), answer: answer(p.n1, p.n2, 1) }),
    apply: {
      inputs: [
        { key: 'n1', label: 'n₁ осердя', unit: '', min: 1, max: 4, def: 1.52 },
        { key: 'n2', label: 'n₂ оболонки', unit: '', min: 1, max: 4, def: 1.49 },
        { key: 'L', label: 'Довжина L', unit: 'км', min: 0, max: 1e+6, def: 10 }
      ],
      calc: v => ({ warn: v.n2 >= v.n1 ? 'Потрібно n₁ > n₂.' : '', steps: [`Дано: n₁ = ${fmt(v.n1)}; n₂ = ${fmt(v.n2)}; L = ${fmt(v.L)} км`, ...steps(v.n1, v.n2, v.L)], result: answer(v.n1, v.n2, v.L) }),
      assumptions: ['θ_c = arcsin(n₂/n₁) [1].', 'NA = (1/n₀)√(n₁² − n₂²), вхід з повітря n₀ = 1 [2].', 'c = 299 792 458 м/с [3]; швидкість в осерді c/n₁.', 'Витік на вигині показано якісно; поріг на схемі умовний.'],
      limits: ['Ступінчасте волокно.', 'Час — для променя вздовж осі; модову дисперсію та згасання не враховано.'],
      mistakes: ['Роблять n оболонки більшим за n осердя.', 'Плутають критичний кут (від нормалі) з кутом входу (від осі).'],
      refs: [{ name: 'Приклад: n₁ = 1,52, n₂ = 1,49', value: 'NA ≈ 0,30; θ_max ≈ 17,5°', src: 2 }]
    },
    quiz: [
      { q: 'Щоб світло трималось в осерді, потрібно…', options: ['n₁ > n₂', 'n₁ < n₂'], right: 0, why: 'Умова повного внутрішнього відбиття [1].' },
      { q: 'Різницю n₁ і n₂ збільшили. NA…', options: ['зросла', 'зменшилась'], right: 0, why: 'NA = √(n₁² − n₂²) [2].' },
      { q: 'Кут входу більший за θ_max. Світло…', options: ['витікає в оболонку', 'іде швидше'], right: 0, why: '[2].' },
      { q: 'Час у волокні вдвічі довшому…', options: ['удвічі більший', 'такий самий'], right: 0, why: 't = Ln₁/c.' },
      { q: 'Критичний кут відлічують від…', options: ['нормалі до межі', 'осі волокна'], right: 0, why: '[1].' }
    ],
    related: ['fz-19-002', 'fz-19-105'],
    checked: '2026-12-28',
    sources: [{ author: 'Samuel J. Ling, Jeff Sanny, William Moebs', title: 'University Physics Volume 3, розд. 1.4 «Total Internal Reflection»', publisher: 'Houston: OpenStax', year: 2016, pages: 'Рівняння 1.5; волоконна оптика', url: 'https://openstax.org/books/university-physics-volume-3/pages/1-4-total-internal-reflection', accessed: '2026-12-27' }, { author: 'Steven W. Ellingson', title: 'Electromagnetics II, розд. 8.2 «Acceptance Angle»', publisher: 'Physics LibreTexts', pages: 'Розд. 8.2', url: 'https://phys.libretexts.org/Bookshelves/Electricity_and_Magnetism/Electromagnetics_II_(Ellingson)/08:_Optical_Fiber/8.02:_Acceptance_Angle', accessed: '2026-12-28' }, { author: 'National Institute of Standards and Technology', title: 'Fundamental Physical Constants, Complete Listing', publisher: 'National Institute of Standards and Technology', pages: 'standard acceleration of gravity, speed of light', url: 'https://physics.nist.gov/cuu/Constants/Table/allascii.txt', accessed: '2026-12-28' }]
  });
})();
