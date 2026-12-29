/* Картка fz-09-105. Модель: f_б = |f1 − f2|; лінійне накладання. Несуча частота в анімації зменшена. */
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
  const beat = (f1, f2) => Math.abs(f1 - f2);
  const steps = (f1, f2) => { const b = beat(f1, f2); return [`f_б = |f₁ − f₂| = |${fmt(f1)} − ${fmt(f2)}| = ${fmt(b)} Гц`, b ? `T_б = 1/f_б = ${sci(1 / b)} с` : 'частоти однакові — биття немає']; };
  const answer = (f1, f2) => { const b = beat(f1, f2); return b ? `f_б = ${fmt(b)} Гц; T_б = ${sci(1 / b)} с` : 'биття немає'; };

  VYDYVO.card({
    id: 'fz-09-105',
    title: 'Биття',
    level: 2,
    tags: ['биття', 'накладання коливань', 'звук', 'настроювання інструментів'],
    desc: 'Два тони з близькими частотами, складаючись, то підсилюють, то послаблюють один одного: гучність пульсує з частотою биття. Так настроюють інструменти за камертоном. Межі: лінійне накладання двох гармонічних коливань.',
    formula: '<math display="block"><msub><mi>f</mi><mtext>б</mtext></msub><mo>=</mo><mo>|</mo><msub><mi>f</mi><mn>1</mn></msub><mo>−</mo><msub><mi>f</mi><mn>2</mn></msub><mo>|</mo></math>',
    vars: [['f₁, f₂', 'частоти тонів', 'Гц'], ['f_б', 'частота биття', 'Гц'], ['T_б', 'період биття', 'с']],
    params: [
      { key: 'f1', label: 'Частота f₁', unit: 'Гц', min: 250, max: 270, step: 1, def: 260 },
      { key: 'f2', label: 'Частота f₂', unit: 'Гц', min: 250, max: 270, step: 1, def: 264 },
      { key: 'a1', label: 'Амплітуда 1', unit: '', min: 0.2, max: 1, step: 0.1, def: 1 },
      { key: 'a2', label: 'Амплітуда 2', unit: '', min: 0.2, max: 1, step: 0.1, def: 1 }
    ],
    anim: {
      view: [360, 380],
      setup(svg, lib) {
        const el = {};
        el.ax = ln(lib, svg, 'var(--muted)', 1); el.ax2 = ln(lib, svg, 'var(--muted)', 1); el.ax3 = ln(lib, svg, 'var(--muted)', 1); el.g1 = ln(lib, svg, '#2563eb', 1.5); el.g2 = ln(lib, svg, '#059669', 1.5); el.s = ln(lib, svg, '#dc2626', 1.8);
        el.e1 = ln(lib, svg, 'var(--muted)', 1.5, { strokeDasharray: '5 4' }); el.e2 = ln(lib, svg, 'var(--muted)', 1.5, { strokeDasharray: '5 4' });
        el.cur = ln(lib, svg, '#f59e0b', 2); el.v = dot(lib, svg, 12, '#f59e0b');
        cap(lib, svg, 'тон 1', 8, 16); cap(lib, svg, 'тон 2', 8, 90); cap(lib, svg, 'сума та огинаюча (1 с)', 8, 166);
        el.r1 = info(lib, svg); el.r2 = info(lib, svg);
        return el;
      },
      frame(t, p, el) {
        const d1 = p.f1 - 240, d2 = p.f2 - 240, X = u => 10 + u * 340;
        const y1 = u => p.a1 * Math.cos(2 * Math.PI * d1 * u), y2 = u => p.a2 * Math.cos(2 * Math.PI * d2 * u);
        const env = u => Math.sqrt(p.a1 * p.a1 + p.a2 * p.a2 + 2 * p.a1 * p.a2 * Math.cos(2 * Math.PI * (p.f1 - p.f2) * u));
        const wave = (f, y0, k) => { const a = []; for (let i = 0; i <= 600; i++) { const u = i / 600; a.push([X(u), y0 - k * f(u)]); } return a; };
        el.ax.set([[10, 50], [350, 50]]); el.ax2.set([[10, 124], [350, 124]]); el.ax3.set([[10, 240], [350, 240]]);
        el.g1.set(wave(y1, 50, 26)); el.g2.set(wave(y2, 124, 26)); el.s.set(wave(u => y1(u) + y2(u), 240, 32));
        el.e1.set(wave(env, 240, 32)); el.e2.set(wave(u => -env(u), 240, 32));
        const c = (t % 8) / 8;
        el.cur.set([[X(c), 172], [X(c), 308]]);
        el.v.set(324, 340); el.v.el.style.opacity = String(Math.max(0.05, env(c) / (p.a1 + p.a2)));
        el.r1.set(8, 336, `f_б = ${fmt(beat(p.f1, p.f2))} Гц`);
        el.r2.set(8, 362, 'коло — гучність у мить курсора');
      }
    },
    example: p => ({ given: `f₁ = ${fmt(p.f1)} Гц; f₂ = ${fmt(p.f2)} Гц`, steps: steps(p.f1, p.f2), answer: answer(p.f1, p.f2) }),
    apply: {
      inputs: [
        { key: 'mode', label: 'Шукати', options: ['частоту биття', 'невідому частоту'], def: 0 },
        { key: 'f1', label: 'Відома частота f₁', unit: 'Гц', min: 0, max: 1e+9, def: 256 },
        { key: 'f2', label: 'Частота f₂', unit: 'Гц', min: 0, max: 1e+9, def: 260, when: { mode: 0 } },
        { key: 'N', label: 'Пораховано биттів', unit: '', min: 0, max: 1e+6, def: 20, when: { mode: 1 } },
        { key: 't', label: 'За час', unit: 'с', min: 0.001, max: 1e+6, def: 5, when: { mode: 1 } }
      ],
      calc: v => { if (v.mode === 0) return { warn: '', steps: [`Дано: f₁ = ${fmt(v.f1)} Гц; f₂ = ${fmt(v.f2)} Гц`, ...steps(v.f1, v.f2)], result: answer(v.f1, v.f2) }; const b = v.N / v.t; return { warn: 'Биття не показує, яка частота вища: можливі два значення.', steps: [`Дано: f₁ = ${fmt(v.f1)} Гц; N = ${fmt(v.N)}; t = ${fmt(v.t)} с`, `f_б = N/t = ${fmt(b)} Гц`, `f₂ = f₁ ± f_б`], result: `f₂ = ${fmt(v.f1 - b)} Гц або ${fmt(v.f1 + b)} Гц` }; },
      assumptions: ['f_б = |f₂ − f₁|; сума 2A cos(2πf_ср t)·cos(2π(Δf/2)t) [1].', 'В анімації несучу частоту зменшено на 240 Гц, частоту биття збережено. Звук не відтворюється.'],
      limits: ['Два гармонічні тони, лінійне накладання.', 'Вухо чує биття лише за невеликої різниці частот.'],
      mistakes: ['Беруть половину різниці частот як частоту биття.', 'Забувають, що невідома частота може бути як вищою, так і нижчою.'],
      refs: [{ name: 'Камертони 256 і 512 Гц (приклад 17.7)', value: 'f_б = 256 Гц', src: 1 }]
    },
    quiz: [
      { q: 'f₁ = 440 Гц, f₂ = 444 Гц. Частота биття…', options: ['4 Гц', '2 Гц', '442 Гц'], right: 0, why: '|f₂ − f₁| [1].' },
      { q: 'Різницю частот зменшують. Пульсації стають…', options: ['рідшими', 'частішими'], right: 0, why: 'f_б менша.' },
      { q: 'Частоти однакові. Биття…', options: ['немає', 'найсильніше'], right: 0, why: 'f_б = 0.' },
      { q: '10 биттів за 5 с. f_б =', options: ['2 Гц', '50 Гц'], right: 0, why: 'N/t.' },
      { q: 'Найглибші биття, коли амплітуди…', options: ['однакові', 'дуже різні'], right: 0, why: 'У мінімумі сума дорівнює нулю.' }
    ],
    related: ['fz-09-003', 'fz-10-002'],
    checked: '2026-12-28',
    sources: [{ author: 'William Moebs, Samuel J. Ling, Jeff Sanny', title: 'University Physics Volume 1, розд. 17.6 «Beats»', publisher: 'Houston: OpenStax', year: 2016, pages: 'Приклад 17.7', url: 'https://openstax.org/books/university-physics-volume-1/pages/17-6-beats', accessed: '2026-12-27' }]
  });
})();
