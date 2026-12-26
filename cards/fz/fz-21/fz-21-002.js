/* Картка fz-21-002. Модель: модель Бора; E_n = −13,6/n² еВ. */
(() => {
  const fmt = x => String(+(Math.abs(x) < 1e-12 ? 0 : x).toPrecision(4)).replace('.', ',').replace(/-/g, '−');
  const st = (o, s) => { Object.assign(o.el.style, s); return o; };
  const info = (lib, svg) => { const q = lib.text(svg, '', 'label'); q.el.style.fill = 'var(--text)'; q.el.style.fontSize = '13px'; return q; };
  const ln = (lib, svg, w, extra) => st(lib.path(svg, ''), Object.assign({ stroke: 'var(--text)', strokeWidth: String(w) }, extra || {}));
  const dot = (lib, svg, r, c) => st(lib.circle(svg, r), { fill: c });
  const rad = a => a * Math.PI / 180, deg = a => a * 180 / Math.PI;
  const E = n => -13.6 / (n * n);
  const yL = n => 30 + 210 * (-E(n)) / 13.6;

  VYDYVO.card({
    id: 'fz-21-002',
    title: 'Рівні енергії атома водню',
    level: 3,
    tags: ['атом водню', 'модель Бора', 'рівні енергії', 'іонізація', 'квантова фізика'],
    desc: 'У моделі Бора електрон в атомі водню може мати лише певні значення енергії. Щоб видалити його з рівня n, потрібна енергія іонізації 13,6/n² еВ.',
    formula: '<math display="block"><msub><mi>E</mi><mi>n</mi></msub><mo>=</mo><mo>−</mo><mfrac><mrow><mn>13,6</mn><mtext> еВ</mtext></mrow><msup><mi>n</mi><mn>2</mn></msup></mfrac></math>',
    vars: [['n', 'номер рівня: 1, 2, 3, …', '—'], ['E_n', 'енергія електрона на рівні', 'еВ']],
    params: [{ key: 'n', label: 'Номер рівня n', unit: '', min: 1, max: 6, step: 1, def: 1 }],
    anim: {
      view: [360, 300],
      setup(svg, lib) {
        const el = { o: [], l: [], t: [] };
        for (let n = 1; n <= 6; n++) { el.o.push(st(lib.circle(svg, 10 + 14 * n), { fill: 'none', stroke: 'var(--text)' })); el.l.push(ln(lib, svg, 2)); el.t.push(info(lib, svg)); }
        el.p = dot(lib, svg, 8, '#ef4444'); el.e = dot(lib, svg, 6, '#38bdf8'); el.m = dot(lib, svg, 6, '#38bdf8'); el.z = ln(lib, svg, 1, { strokeDasharray: '4 4' }); el.zt = info(lib, svg); el.r1 = info(lib, svg); el.r2 = info(lib, svg);
        return el;
      },
      frame(t, p, el) {
        const n = p.n, R = 10 + 14 * n, a = t * (0.6 + 3 / n);
        el.p.set(105, 125);
        el.o.forEach((o, i) => { o.set(105, 125); o.el.style.opacity = i + 1 === n ? '1' : '0.2'; o.el.style.strokeWidth = i + 1 === n ? '2' : '1'; });
        el.e.set(105 + R * Math.cos(a), 125 - R * Math.sin(a));
        el.l.forEach((q, i) => { const y = yL(i + 1); q.set([[220, y], [300, y]]); q.el.style.stroke = i + 1 === n ? '#38bdf8' : 'var(--text)'; q.el.style.strokeWidth = i + 1 === n ? '4' : '1';
          el.t[i].set(305, i < 2 ? y + 4 : 48, i < 2 ? `n=${i + 1}` : i === 2 ? `n=3…6` : ``); });
        el.m.set(260 + 25 * Math.sin(t * 2), yL(n));
        el.z.set([[220, 30], [300, 30]]); el.zt.set(236, 20, 'E = 0');
        el.r1.set(8, 270, `E${n} = ${fmt(+E(n).toFixed(3))} еВ`);
        el.r2.set(8, 291, `енергія іонізації: ${fmt(+(-E(n)).toFixed(3))} еВ`);
      }
    },
    example: p => ({ given: `n = ${p.n}`, steps: [`E_n = −13,6/n² = ${fmt(E(p.n))} еВ`, `E_іон = 0 − E_n = ${fmt(-E(p.n))} еВ`], answer: `E = ${fmt(E(p.n))} еВ; іонізація ${fmt(-E(p.n))} еВ` }),
    apply: {
      inputs: [{ key: 'n', label: 'Номер рівня n (ціле)', unit: '', min: 1, max: 1000, def: 1, from: 'n' }],
      calc: v => { const n = Math.round(v.n); return { warn: n !== v.n ? 'n має бути цілим: округлено.' : '', steps: [`Дано: n = ${n}`, `E_n = −13,6/${n}² = ${fmt(E(n))} еВ`, `E_іон = ${fmt(-E(n))} еВ`], result: `E = ${fmt(E(n))} еВ; іонізація ${fmt(-E(n))} еВ` }; },
      assumptions: ['Модель Бора, E₁ = −13,6 еВ [1].', 'Нуль енергії — вільний нерухомий електрон.'],
      limits: ['Лише атом з одним електроном [1].', 'Модель напівкласична [1].', 'Радіуси орбіт і швидкість на рисунку умовні, не в масштабі.'],
      mistakes: ['Гублять знак мінус енергії рівня.', 'Ділять на n замість n².'],
      refs: [{ name: 'E₁', value: '−13,6 еВ', src: 1 }]
    },
    quiz: [
      { q: 'E₂ = ?', options: ['−6,8 еВ', '−3,4 еВ', '−1,51 еВ'], right: 1, why: '−13,6/4.' },
      { q: 'Енергія іонізації з основного стану?', options: ['13,6 еВ', '3,4 еВ', '0'], right: 0, why: 'E₁ = −13,6 еВ [1].' },
      { q: 'n зростає. Енергія рівня…', options: ['зростає до нуля', 'спадає', 'не змінюється'], right: 0, why: '−13,6/n² [1].' },
      { q: 'Чи застосовна модель до атома з двома електронами?', options: ['так', 'ні', 'лише при n = 1'], right: 1, why: 'Обмеження моделі [1].' },
      { q: 'E₆ ≈ ?', options: ['−0,378 еВ', '−2,27 еВ', '−0,85 еВ'], right: 0, why: 'Приклад 6.10 [1].' }
    ],
    note: 'Відстань між сусідніми рівнями швидко зменшується.',
    related: ['fz-21-003'],
    checked: '2026-12-26',
    sources: [{ author: 'Samuel J. Ling, Jeff Sanny, William Moebs', title: 'University Physics Volume 3, розд. 6.4 «Bohr\'s Model of the Hydrogen Atom»', publisher: 'Houston: OpenStax', year: 2016, pages: 'Рівняння 6.45–6.49; приклади 6.9, 6.10', url: 'https://openstax.org/books/university-physics-volume-3/pages/6-4-bohrs-model-of-the-hydrogen-atom', accessed: '2026-12-26' }]
  });
})();
