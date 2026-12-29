/* Картка fz-14-106. Модель: E = U/d; W = e·E·λ ≥ W_іон; електрон втрачає енергію при кожному зіткненні. Якісна модель. */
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
  const WI = 15.76;
  const steps = (E, lam, Wi) => { const W = E * lam; return [`W = eEλ = ${sci(E)}·${sci(lam)} = ${sci(W)} еВ`, `W ${W >= Wi ? '≥' : '<'} W_іон = ${fmt(Wi)} еВ`]; };
  const verdict = (E, lam, Wi) => E * lam >= Wi ? 'ударна іонізація можлива' : 'ударна іонізація неможлива';

  VYDYVO.card({
    id: 'fz-14-106',
    title: 'Струм у газі: іонізація та розряд',
    level: 2,
    tags: ['струм у газі', 'іонізація', 'лавина', 'газовий розряд', 'довжина вільного пробігу'],
    desc: 'Електрон розганяється полем між зіткненнями. Якщо набраної на довжині вільного пробігу енергії вистачає, щоб вибити електрон з атома, їх стає двоє, потім четверо — виникає лавина, і газ проводить струм. Межі: якісна модель; пробивну напругу вона не прогнозує.',
    formula: '<math display="block"><mi>W</mi><mo>=</mo><mi>e</mi><mi>E</mi><mi>λ</mi><mo>≥</mo><msub><mi>W</mi><mtext>іон</mtext></msub></math>',
    vars: [['W', 'енергія електрона на пробігу', 'еВ'], ['E', 'напруженість поля', 'В/м'], ['λ', 'довжина вільного пробігу', 'м'], ['W_іон', 'енергія іонізації атома', 'еВ']],
    params: [
      { key: 'U', label: 'Напруга U', unit: 'В', min: 100, max: 2000, step: 100, def: 1000 },
      { key: 'd', label: 'Відстань між електродами d', unit: 'см', min: 5, max: 50, step: 5, def: 20 },
      { key: 'p', label: 'Тиск газу p', unit: 'Па', min: 10, max: 500, step: 10, def: 30 }
    ],
    anim: {
      view: [360, 310],
      setup(svg, lib) {
        const el = { g: [], e: [] };
        el.tube = ln(lib, svg, 'var(--text)', 2, { fill: 'rgba(168,85,247,0)' });
        el.k = ln(lib, svg, '#2563eb', 6); el.a = ln(lib, svg, '#dc2626', 6);
        for (let i = 0; i < 40; i++) el.g.push(dot(lib, svg, 4, 'var(--muted)'));
        for (let i = 0; i < 80; i++) el.e.push(dot(lib, svg, 3, '#f59e0b'));
        cap(lib, svg, 'катод −', 10, 28); cap(lib, svg, 'анод +', 300, 28); cap(lib, svg, 'аргон: атоми сірі, електрони жовті', 8, 200);
        el.r1 = info(lib, svg); el.r2 = info(lib, svg); el.r3 = info(lib, svg);
        return el;
      },
      frame(t, p, el) {
        const E = p.U / (p.d / 100), lam = 0.1 / p.p, W = E * lam, ion = W >= WI;
        el.tube.set([[20, 40], [340, 40], [340, 180], [20, 180], [20, 40]]);
        el.k.set([[30, 55], [30, 165]]); el.a.set([[330, 55], [330, 165]]);
        el.g.forEach((g, i) => g.set(48 + (i * 73) % 265 + 2 * Math.sin(5 * t + i), 52 + (i * 41) % 118 + 2 * Math.cos(4 * t + i)));
        const step = Math.max(22, Math.min(90, lam * 1000 * 9)), n = Math.ceil(290 / step), c = (t % 4) / 3.2;
        const x = 34 + Math.min(1, c) * 294, k = Math.floor((x - 34) / step), count = Math.min(80, ion ? Math.pow(2, Math.min(k, 7)) : 3);
        const frac = ((x - 34) % step) / step, xs = 34 + k * step + step * frac * frac;
        el.e.forEach((d, i) => { d.el.style.display = i < count && c <= 1.15 ? '' : 'none'; const y = 110 + (ion ? ((i * 29) % 100 - 50) * Math.min(1, k / 4) : (i - 1) * 40); d.set(Math.max(34, Math.min(326, xs - (i * 17) % 37)), y); });
        const glow = ion ? Math.min(0.45, c * 0.45 * Math.min(1, W / (2 * WI))) : 0;
        el.tube.el.style.fill = `rgba(168,85,247,${glow.toFixed(2)})`;
        el.r1.set(8, 232, `E = ${fmt(+E.toFixed(0))} В/м; λ ≈ ${fmt(+(lam * 1000).toFixed(2))} мм`);
        el.r2.set(8, 256, `W = ${fmt(+W.toFixed(1))} еВ; W_іон = ${fmt(WI)} еВ`);
        el.r3.set(8, 284, ion ? 'лавина: газ світиться й проводить' : 'енергії замало: лавини немає');
      }
    },
    example: p => { const E = p.U / (p.d / 100), lam = 0.1 / p.p; return { given: `U = ${fmt(p.U)} В; d = ${fmt(p.d)} см → E = U/d = ${fmt(+E.toFixed(0))} В/м; λ = ${sci(lam)} м; аргон`, steps: steps(E, lam, WI), answer: verdict(E, lam, WI) }; },
    apply: {
      inputs: [
        { key: 'E', label: 'Напруженість поля E', unit: 'В/м', min: 0, max: 1e+12, def: 10000 },
        { key: 'lam', label: 'Довжина вільного пробігу λ', unit: 'м', min: 1e-12, max: 1e+3, def: 0.002 },
        { key: 'W', label: 'Енергія іонізації', unit: 'еВ', min: 0.1, max: 100, def: 15.76 }
      ],
      calc: v => ({ warn: '', steps: [`Дано: E = ${fmt(v.E)} В/м; λ = ${sci(v.lam)} м; W_іон = ${fmt(v.W)} еВ`, ...steps(v.E, v.lam, v.W)], result: `W = ${sci(v.E * v.lam)} еВ: ${verdict(v.E, v.lam, v.W)}` }),
      assumptions: ['Заряд e, пройшовши різницю потенціалів Eλ, набуває енергію Eλ в еВ [1].', 'Аргон: перша енергія іонізації 15,76 еВ [2].', 'Вільні електрони, вибиваючи нові, утворюють лавину [3].', 'Припущення картки: E = U/d однорідне, при зіткненні електрон втрачає всю енергію.', 'В анімації λ = 0,1 м·Па / p — умовне базове значення; пропорційність λ ∝ 1/p — рівняння 2.10 [4].'],
      limits: ['Якісна модель: пробивну напругу не прогнозує.', 'Розкид довжин пробігу, рекомбінацію та вторинну емісію не враховано.'],
      mistakes: ['Беруть відстань між електродами замість довжини пробігу.', 'Вважають, що за вищого тиску іонізувати легше.'],
      refs: [{ name: 'Аргон, енергія іонізації', value: '15,76 еВ', src: 2 }]
    },
    quiz: [
      { q: 'Тиск зменшили. λ…', options: ['зростає', 'зменшується'], right: 0, why: 'λ ∝ 1/p [4].' },
      { q: 'E = 5000 В/м, λ = 2 мм. Енергія електрона…', options: ['10 еВ', '10 000 еВ'], right: 0, why: 'W = Eλ в еВ.' },
      { q: 'Ударна іонізація можлива, якщо…', options: ['W ≥ W_іон', 'W < W_іон'], right: 0, why: 'Енергії має вистачати.' },
      { q: 'Лавина — це…', options: ['зростання числа вільних електронів', 'охолодження газу'], right: 0, why: '[3].' },
      { q: 'Газ без іонів та вільних електронів…', options: ['не проводить струм', 'добре проводить'], right: 0, why: 'Немає носіїв заряду.' }
    ],
    related: ['fz-14-001', 'fz-14-105'],
    checked: '2026-12-28',
    sources: [{ author: 'William Moebs, Samuel J. Ling, Jeff Sanny', title: 'University Physics Volume 2, розд. 7.2 «Electric Potential and Potential Difference»', publisher: 'Houston: OpenStax', year: 2016, pages: 'Електронвольт', url: 'https://openstax.org/books/university-physics-volume-2/pages/7-2-electric-potential-and-potential-difference', accessed: '2026-12-27' }, { author: 'NIST', title: 'NIST Atomic Spectra Database: Ionization Energies', publisher: 'National Institute of Standards and Technology', pages: 'Ar I', url: 'https://physics.nist.gov/cgi-bin/ASD/ie.pl?spectra=argon&units=1&e_out=0&unc_out=1&at_num_out=1&el_name_out=1&ion_charge_out=1&biblio=1', accessed: '2026-12-28' }, { author: 'Wikipedia contributors', title: 'Electron avalanche', publisher: 'Wikipedia', pages: 'Impact ionization', url: 'https://en.wikipedia.org/wiki/Electron_avalanche', accessed: '2026-12-28' }, { author: 'William Moebs, Samuel J. Ling, Jeff Sanny', title: 'University Physics Volume 2, розд. 2.2 «Pressure, Temperature, and RMS Speed»', publisher: 'Houston: OpenStax', year: 2016, pages: 'Рівняння 2.10', url: 'https://openstax.org/books/university-physics-volume-2/pages/2-2-pressure-temperature-and-rms-speed', accessed: '2026-12-27' }]
  });
})();
