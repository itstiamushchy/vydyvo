/* Картка fz-22-002. Модель: баланс масового A та зарядового Z чисел. */
(() => {
  const fmt = x => String(+(Math.abs(x) < 1e-12 ? 0 : x).toPrecision(4)).replace('.', ',').replace(/-/g, '−');
  const st = (o, s) => { Object.assign(o.el.style, s); return o; };
  const info = (lib, svg) => { const q = lib.text(svg, '', 'label'); q.el.style.fill = 'var(--text)'; q.el.style.fontSize = '13px'; return q; };
  const ln = (lib, svg, w, extra) => st(lib.path(svg, ''), Object.assign({ stroke: 'var(--text)', strokeWidth: String(w) }, extra || {}));
  const dot = (lib, svg, r, c) => st(lib.circle(svg, r), { fill: c });
  const rad = a => a * Math.PI / 180, deg = a => a * 180 / Math.PI;

  const NAMES = ['α', 'β⁻', 'β⁺'], PART = ['ядро гелію ⁴₂He (2 протони, 2 нейтрони)', 'електрон і антинейтрино', 'позитрон і нейтрино'];
  const calc = (A, Z, k) => { const a = k === 0 ? A - 4 : A, z = k === 0 ? Z - 2 : k === 1 ? Z + 1 : Z - 1; return { a, z, ok: Z <= A && z >= 0 && a >= 1 && z <= a }; };
  const steps = (A, Z, k) => { const r = calc(A, Z, k);
    return r.ok ? [k === 0 ? `A′ = A − 4 = ${r.a}; Z′ = Z − 2 = ${r.z}` : `A′ = A = ${r.a}; Z′ = Z ${k === 1 ? '+' : '−'} 1 = ${r.z}`, `частинка: ${PART[k]}`] : ['такі A і Z не задовольняють баланс']; };
  const answer = (A, Z, k) => { const r = calc(A, Z, k); return r.ok ? `${NAMES[k]}-розпад: A′ = ${r.a}, Z′ = ${r.z}` : 'перевірте A і Z'; };

  VYDYVO.card({
    id: 'fz-22-002',
    title: 'Альфа- та бета-розпад',
    level: 3,
    tags: ['альфа-розпад', 'бета-розпад', 'масове число', 'зарядове число', 'ядерна фізика'],
    desc: 'Під час розпаду ядро випускає частинку й перетворюється на інше ядро. Альфа-розпад зменшує A на 4 і Z на 2, а бета-розпад змінює Z на одиницю при сталому A.',
    formula: '<math display="block"><mmultiscripts><mi>X</mi><mprescripts/><mi>Z</mi><mi>A</mi></mmultiscripts><mo>→</mo><mmultiscripts><mi>Y</mi><mprescripts/><mrow><mi>Z</mi><mo>−</mo><mn>2</mn></mrow><mrow><mi>A</mi><mo>−</mo><mn>4</mn></mrow></mmultiscripts><mo>+</mo><mmultiscripts><mi>He</mi><mprescripts/><mn>2</mn><mn>4</mn></mmultiscripts></math><math display="block"><mmultiscripts><mi>X</mi><mprescripts/><mi>Z</mi><mi>A</mi></mmultiscripts><mo>→</mo><mmultiscripts><mi>Y</mi><mprescripts/><mrow><mi>Z</mi><mo>±</mo><mn>1</mn></mrow><mi>A</mi></mmultiscripts><mo>+</mo><msup><mi>e</mi><mo>∓</mo></msup><mo>+</mo><mi>ν</mi></math>',
    vars: [['A', 'масове число (протони + нейтрони)', '—'], ['Z', 'зарядове число (протони)', '—'], ['ν', 'нейтрино (при β⁻ — антинейтрино)', '—']],
    params: [
      { key: 'A', label: 'Масове число A', unit: '', min: 4, max: 240, step: 1, def: 238 },
      { key: 'Z', label: 'Зарядове число Z', unit: '', min: 2, max: 100, step: 1, def: 92 },
      { key: 'k', label: 'Тип: 1 α, 2 β⁻, 3 β⁺', unit: '', min: 1, max: 3, step: 1, def: 1 }
    ],
    anim: {
      view: [360, 300],
      setup(svg, lib) {
        const el = { n: [], q: [] };
        for (let i = 0; i < 40; i++) el.n.push(dot(lib, svg, 9, '#94a3b8'));
        for (let i = 0; i < 4; i++) el.q.push(dot(lib, svg, 8, '#ef4444'));
        el.tr = ln(lib, svg, 1, { strokeDasharray: '4 4' }); el.nu = dot(lib, svg, 3, '#a78bfa');
        el.t0 = info(lib, svg); el.t1 = info(lib, svg); el.r1 = info(lib, svg); el.r2 = info(lib, svg);
        return el;
      },
      frame(t, p, el) {
        const k = p.k - 1, r = calc(p.A, p.Z, k), u = (t % 4) / 4, go = r.ok ? Math.max(0, u - 0.35) / 0.65 : 0;
        const frac = p.Z / Math.max(p.A, p.Z);
        el.n.forEach((d, i) => { const R = 9 * Math.sqrt(i), a = i * 2.4, j = u < 0.35 ? 1.5 * Math.sin(t * 20 + i) : 0;
          d.set(110 + R * Math.cos(a) + j, 130 + R * Math.sin(a)); d.el.style.fill = (i * 17) % 40 < 40 * frac ? '#ef4444' : '#94a3b8'; });
        const x = 165 + 170 * go, y = 130 - 70 * go;
        const off = [[-6, -6], [6, -6], [-6, 6], [6, 6]];
        el.q.forEach((d, i) => { const show = go > 0 && (k === 0 || i === 0);
          d.set(x + (k === 0 ? off[i][0] : 0), y + (k === 0 ? off[i][1] : 0)); d.el.style.opacity = show ? '1' : '0';
          d.el.style.fill = k === 0 ? (i % 3 === 0 ? '#ef4444' : '#94a3b8') : k === 1 ? '#38bdf8' : '#f59e0b'; });
        el.tr.set(go > 0 ? [[165, 130], [x, y]] : []);
        el.nu.set(165 + 170 * go, 130 + 80 * go); el.nu.el.style.opacity = k > 0 && go > 0 ? '1' : '0';
        el.t0.set(60, 215, `A = ${p.A}, Z = ${p.Z}`); el.t1.set(230, 30, NAMES[k]);
        el.r1.set(8, 270, r.ok ? `дочірнє ядро: A′ = ${r.a}, Z′ = ${r.z}` : 'перевірте A і Z (Z ≤ A)');
        el.r2.set(8, 291, k === 0 ? 'вилітає α-частинка' : `вилітають: ${PART[k]}`);
      }
    },
    example: p => ({ given: `A = ${p.A}; Z = ${p.Z}; ${NAMES[p.k - 1]}-розпад`, steps: steps(p.A, p.Z, p.k - 1), answer: answer(p.A, p.Z, p.k - 1) }),
    apply: {
      inputs: [
        { key: 'A', label: 'Масове число A', unit: '', min: 1, max: 300, def: 238, from: 'A' },
        { key: 'Z', label: 'Зарядове число Z', unit: '', min: 0, max: 130, def: 92, from: 'Z' },
        { key: 'k', label: 'Тип розпаду', options: ['альфа', 'бета мінус', 'бета плюс'], def: 0 }
      ],
      calc: v => { const A = Math.round(v.A), Z = Math.round(v.Z); return { warn: A !== v.A || Z !== v.Z ? 'A і Z мають бути цілими: округлено.' : '', steps: [`Дано: A = ${A}; Z = ${Z}`, ...steps(A, Z, v.k)], result: answer(A, Z, v.k) }; },
      assumptions: ['Правила зміни A і Z для α, β⁻ і β⁺ [1].', 'Початковий приклад: ²³⁸U → ²³⁴Th + α [1].'],
      limits: ['Перевіряється лише баланс A і Z, а не те, чи відбувається такий розпад насправді.', 'Кількість кружків і траєкторії на рисунку умовні; межі повзунків умовні.'],
      mistakes: ['При β⁻-розпаді зменшують Z.', 'Вважають, що при β-розпаді змінюється A.'],
      refs: [{ name: 'α', value: '²³⁸U → ²³⁴Th', src: 1 }, { name: 'β⁻', value: '²³⁴Th → ²³⁴Pa', src: 1 }, { name: 'β⁺', value: '²⁶Al → ²⁶Mg', src: 1 }]
    },
    quiz: [
      { q: '²³⁸U (Z = 92), α-розпад. Z′ = ?', options: ['90', '91', '88'], right: 0, why: 'Z − 2 [1].' },
      { q: 'При β⁻-розпаді Z…', options: ['зменшується на 1', 'збільшується на 1', 'не змінюється'], right: 1, why: 'Нейтрон стає протоном [1].' },
      { q: 'При β⁺-розпаді вилітає…', options: ['електрон', 'позитрон', 'протон'], right: 1, why: 'Позитрон і нейтрино [1].' },
      { q: 'α-частинка — це…', options: ['ядро гелію', 'електрон', 'фотон'], right: 0, why: '⁴₂He [1].' },
      { q: 'Гамма-розпад змінює A і Z?', options: ['так', 'ні', 'тільки Z'], right: 1, why: 'Випромінюється лише фотон [1].' }
    ],
    note: 'Перемикайте тип розпаду й стежте за A′ і Z′.',
    related: ['fz-22-001', 'fz-22-003'],
    checked: '2026-12-26',
    sources: [{ author: 'Samuel J. Ling, Jeff Sanny, William Moebs', title: 'University Physics Volume 3, розд. 10.4 «Nuclear Reactions»', publisher: 'Houston: OpenStax', year: 2016, pages: 'Розд. 10.4; рис. 10.14', url: 'https://openstax.org/books/university-physics-volume-3/pages/10-4-nuclear-reactions', accessed: '2026-12-26' }]
  });
})();
