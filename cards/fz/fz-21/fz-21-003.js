/* Картка fz-21-003. Модель: модель Бора; E = 13,6·|1/n₂² − 1/n₁²|; hc = 1240 еВ·нм. */
(() => {
  const fmt = x => String(+(Math.abs(x) < 1e-12 ? 0 : x).toPrecision(4)).replace('.', ',').replace(/-/g, '−');
  const st = (o, s) => { Object.assign(o.el.style, s); return o; };
  const info = (lib, svg) => { const q = lib.text(svg, '', 'label'); q.el.style.fill = 'var(--text)'; q.el.style.fontSize = '13px'; return q; };
  const ln = (lib, svg, w, extra) => st(lib.path(svg, ''), Object.assign({ stroke: 'var(--text)', strokeWidth: String(w) }, extra || {}));
  const dot = (lib, svg, r, c) => st(lib.circle(svg, r), { fill: c });
  const rad = a => a * Math.PI / 180, deg = a => a * 180 / Math.PI;
  const col = l => l >= 380 && l <= 750 ? `hsl(${Math.round(270 * (750 - l) / 370)}, 90%, 50%)` : '#94a3b8';
  const E = n => -13.6 / (n * n);
  const yL = n => 30 + 210 * (-E(n)) / 13.6;

  const calc = (a, b) => { const e = Math.abs(E(b) - E(a)); return { e, l: e ? 1240 / e : null, f: e / 4.136e-15, emit: b < a }; };
  const steps = (a, b) => { const r = calc(a, b);
    return r.e ? [`E = 13,6·|1/${b}² − 1/${a}²| = ${fmt(r.e)} еВ`, `λ = hc/E = ${fmt(r.l)} нм`, `f = E/h = ${fmt(r.f / 1e14)}·10¹⁴ Гц`] : ['n₁ = n₂: переходу немає']; };
  const answer = (a, b) => { const r = calc(a, b); return r.e ? `${r.emit ? 'випромінювання' : 'поглинання'}: E = ${fmt(r.e)} еВ; λ = ${fmt(r.l)} нм; f = ${fmt(r.f / 1e14)}·10¹⁴ Гц` : 'фотона немає'; };

  VYDYVO.card({
    id: 'fz-21-003',
    title: 'Фотони при переходах між рівнями',
    level: 4,
    tags: ['фотон', 'спектр водню', 'перехід', 'серія Бальмера', 'квантова фізика'],
    desc: 'Переходячи на нижчий рівень, електрон випромінює фотон, а щоб піднятися на вищий — поглинає. Енергія фотона дорівнює різниці енергій рівнів.',
    formula: '<math display="block"><mi>h</mi><mi>f</mi><mo>=</mo><mn>13,6</mn><mtext> еВ</mtext><mo>·</mo><mrow><mo>|</mo><mfrac><mn>1</mn><msubsup><mi>n</mi><mn>2</mn><mn>2</mn></msubsup></mfrac><mo>−</mo><mfrac><mn>1</mn><msubsup><mi>n</mi><mn>1</mn><mn>2</mn></msubsup></mfrac><mo>|</mo></mrow><mo>,</mo><mspace width="0.6em"/><mi>λ</mi><mo>=</mo><mfrac><mrow><mi>h</mi><mi>c</mi></mrow><mrow><mi>h</mi><mi>f</mi></mrow></mfrac></math>',
    vars: [['n₁', 'початковий рівень', '—'], ['n₂', 'кінцевий рівень', '—'], ['hf', 'енергія фотона', 'еВ'], ['λ', 'довжина хвилі', 'нм']],
    params: [
      { key: 'a', label: 'Початковий n₁', unit: '', min: 1, max: 6, step: 1, def: 3 },
      { key: 'b', label: 'Кінцевий n₂', unit: '', min: 1, max: 6, step: 1, def: 2 }
    ],
    anim: {
      view: [360, 300],
      setup(svg, lib) {
        const el = { l: [], t: [] };
        for (let n = 1; n <= 6; n++) { el.l.push(ln(lib, svg, 1)); el.t.push(info(lib, svg)); }
        el.w = ln(lib, svg, 2.5); el.a = ln(lib, svg, 1, { strokeDasharray: '4 4' }); el.e = dot(lib, svg, 7, '#38bdf8'); el.r1 = info(lib, svg); el.r2 = info(lib, svg);
        return el;
      },
      frame(t, p, el) {
        const r = calc(p.a, p.b), u = (t / 3) % 1, y1 = yL(p.a), y2 = yL(p.b);
        el.l.forEach((q, i) => { const n = i + 1, on = n === p.a || n === p.b, y = yL(n); q.set([[30, y], [130, y]]); q.el.style.strokeWidth = on ? '3' : '1';
          el.t[i].set(8, n < 3 ? y + 4 : 22, on && n < 3 ? `${n}` : n === 3 ? '3…6' : ''); });
        const j = Math.min(Math.max((u - 0.4) / 0.2, 0), 1);
        el.e.set(80, y1 + (y2 - y1) * j);
        el.a.set([[80, y1], [80, y2]]);
        const pts = [];
        if (r.e && (r.emit ? u > 0.5 : u < 0.5)) {
          const s = r.emit ? (u - 0.5) * 2 : u * 2, ym = (y1 + y2) / 2, head = r.emit ? 90 + 210 * s : 300 - 210 * s, waves = 40 / Math.min(Math.max(r.l, 90), 2000) * 30;
          for (let k = 0; k <= 80; k++) pts.push([head + k * 0.7, ym + 9 * Math.sin(k / 80 * waves * 2 * Math.PI)]);
        }
        el.w.set(pts); el.w.el.style.stroke = r.e ? col(r.l) : '#94a3b8';
        el.r1.set(8, 270, r.e ? `${r.emit ? 'випромінювання' : 'поглинання'}: ${fmt(+r.e.toFixed(3))} еВ` : 'n₁ = n₂: фотона немає');
        el.r2.set(8, 291, r.e ? `λ = ${fmt(+r.l.toFixed(1))} нм` : '');
      }
    },
    example: p => ({ given: `n₁ = ${p.a}; n₂ = ${p.b}`, steps: steps(p.a, p.b), answer: answer(p.a, p.b) }),
    apply: {
      inputs: [
        { key: 'a', label: 'Початковий n₁ (ціле)', unit: '', min: 1, max: 1000, def: 3, from: 'a' },
        { key: 'b', label: 'Кінцевий n₂ (ціле)', unit: '', min: 1, max: 1000, def: 2, from: 'b' }
      ],
      calc: v => { const a = Math.round(v.a), b = Math.round(v.b); return { warn: a !== v.a || b !== v.b ? 'n має бути цілим: округлено.' : '', steps: [`Дано: n₁ = ${a}; n₂ = ${b}`, ...steps(a, b)], result: answer(a, b) }; },
      assumptions: ['Модель Бора: hf = |E_n − E_m|, E₁ = −13,6 еВ [1].', 'hc = 1240 еВ·нм; h = 4,136·10⁻¹⁵ еВ·с [2].'],
      limits: ['Лише атом з одним електроном [1].', 'Через округлення λ для 3→2 ≈ 656,5 нм; за формулою Рідберга 656,3 нм [1].', 'Положення фотона, колір (сірий — поза видимим діапазоном) і темп на рисунку умовні.'],
      mistakes: ['Віднімають номери рівнів замість енергій.', 'Плутають випромінювання з поглинанням.'],
      refs: [{ name: 'Серії за кінцевим рівнем 1 / 2 / 3', value: 'Лаймана / Бальмера / Пашена', src: 1 }, { name: 'Найдовша лінія Бальмера', value: '656,3 нм', src: 1 }]
    },
    quiz: [
      { q: 'Перехід 3→2 — це…', options: ['поглинання', 'випромінювання', 'іонізація'], right: 1, why: 'Енергія атома зменшується [1].' },
      { q: 'Серія Бальмера — переходи на рівень…', options: ['1', '2', '3'], right: 1, why: 'n_f = 2 [1].' },
      { q: 'Енергія фотона 2→1?', options: ['10,2 еВ', '3,4 еВ', '17 еВ'], right: 0, why: '13,6·(1 − 1/4).' },
      { q: 'Більша енергія фотона означає…', options: ['більшу λ', 'меншу λ', 'ту саму λ'], right: 1, why: 'λ = hc/E.' },
      { q: 'Щоб перейти 1→3, електрон має…', options: ['поглинути фотон', 'випромінити фотон', 'нічого'], right: 0, why: 'Перехід на вищий рівень [1].' }
    ],
    note: 'Порівняйте 3→2 (видиме світло) і 2→1.',
    related: ['fz-21-002', 'fz-21-001'],
    checked: '2026-12-26',
    sources: [{ author: 'Samuel J. Ling, Jeff Sanny, William Moebs', title: 'University Physics Volume 3, розд. 6.4 «Bohr\'s Model of the Hydrogen Atom»', publisher: 'Houston: OpenStax', year: 2016, pages: 'Рівняння 6.45–6.49; приклади 6.9, 6.10', url: 'https://openstax.org/books/university-physics-volume-3/pages/6-4-bohrs-model-of-the-hydrogen-atom', accessed: '2026-12-26' },
      { author: 'Samuel J. Ling, Jeff Sanny, William Moebs', title: 'University Physics Volume 3, розд. 6.2 «Photoelectric Effect»', publisher: 'Houston: OpenStax', year: 2016, pages: 'Розд. 6.2; приклади 6.5–6.7', url: 'https://openstax.org/books/university-physics-volume-3/pages/6-2-photoelectric-effect', accessed: '2026-12-26' }]
  });
})();
