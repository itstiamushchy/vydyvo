/* Картка fz-18-002. Модель: шкала діапазонів за частотою; межі умовні там, де діапазони перекриваються. */
(() => {
  const fmt = x => String(+(Math.abs(x) < 1e-12 ? 0 : x).toPrecision(4)).replace('.', ',').replace(/-/g, '−');
  const sci = x => { if (x === 0) return '0'; const e = Math.floor(Math.log10(Math.abs(x))); return e >= -2 && e < 5 ? fmt(x) : `${fmt(x / 10 ** e)}·10^${String(e).replace('-', '−')}`; };
  const st = (o, s) => { Object.assign(o.el.style, s); return o; };
  const info = (lib, svg) => { const q = lib.text(svg, '', 'label'); q.el.style.fill = 'var(--text)'; q.el.style.fontSize = '13px'; return q; };
  const circ = (cx, cy, r) => { const pts = []; for (let a = 0; a <= 48; a++) pts.push([cx + r * Math.cos(a * Math.PI / 24), cy + r * Math.sin(a * Math.PI / 24)]); return pts; };
  const ln = (lib, svg, w, extra) => st(lib.path(svg, ''), Object.assign({ stroke: 'var(--text)', strokeWidth: String(w) }, extra || {}));
  const C = 299792458, H = 6.62607015e-34;
  const band = f => f < 1e9 ? 'радіохвилі' : f < 1e12 ? 'мікрохвилі' : f < C / 750e-9 ? 'інфрачервоне' : f <= C / 400e-9 ? 'видиме світло' : f <= C / 10e-9 ? 'ультрафіолет' : f <= C / 1e-12 ? 'рентгенівське' : 'гамма-випромінювання';

  VYDYVO.card({
    id: 'fz-18-002',
    title: 'Спектр електромагнітних хвиль',
    level: 2,
    tags: ['спектр', 'радіохвилі', 'світло', 'рентген', 'енергія фотона'],
    desc: 'Електромагнітні хвилі поділяють на діапазони за частотою або довжиною хвилі: від радіохвиль до гамма-випромінювання. ' +
          'Сусідні діапазони в природі перекриваються, тому на картці для кожної пари взято одну межу.',
    formula: '<math display="block"><mi>c</mi><mo>=</mo><mi>λ</mi><mi>f</mi><mo>,</mo><mspace width="1em"/><mi>E</mi><mo>=</mo><mi>h</mi><mi>f</mi></math>',
    vars: [['λ', 'довжина хвилі', 'м'], ['f', 'частота', 'Гц'], ['E', 'енергія фотона', 'Дж'], ['h', 'стала Планка', 'Дж·с']],
    params: [
      { key: 'g', label: 'Степінь частоти: f = 10ⁿ, n', unit: '', min: 0.48, max: 20, step: 0.01, def: 9.39 }
    ],
    anim: {
      view: [360, 300],
      setup(svg, lib) {
        const el = {};
        el.sc = ln(lib, svg, 2);
        const e = [0.48, 9, 12, Math.log10(C / 750e-9), Math.log10(C / 400e-9), Math.log10(C / 10e-9), Math.log10(C / 1e-12), 20];
        const X = g => 12 + 336 * (g - 0.48) / 19.52;
        ['радіо', 'мікро', 'ІЧ', '', 'УФ', 'рентген', 'γ'].forEach((n, i) => { const l = info(lib, svg); l.el.style.fontSize = '11px';
          l.set((X(e[i]) + X(e[i + 1])) / 2 - n.length * 3, i % 2 ? 152 : 138, n); });
        el.tk = e.map(g => { const k = ln(lib, svg, 1.5); k.set([[X(g), 105], [X(g), 123]]); return k; });
        el.vis = info(lib, svg); el.vis.el.style.fontSize = '11px';
        el.mk = ln(lib, svg, 3);
        el.wv = ln(lib, svg, 2);
        el.r1 = info(lib, svg); el.r2 = info(lib, svg); el.r3 = info(lib, svg);
        el.X = X;
        return el;
      },
      frame(t, p, el) {
        const f = Math.pow(10, p.g), x = el.X(p.g);
        el.sc.set([[12, 114], [348, 114]]);
        el.vis.set(el.X(14.6) - 22, 172, 'видиме');
        el.mk.set([[x - 7, 90], [x, 105], [x + 7, 90], [x - 7, 90]]);
        const n = 1 + 29 * (p.g - 0.48) / 19.52, pts = [];
        for (let i = 0; i <= 360; i++) pts.push([12 + i * 336 / 360, 45 - 28 * Math.sin(2 * Math.PI * (n * i / 360 - t * 0.7))]);
        el.wv.set(pts);
        el.r1.set(8, 215, `f = ${sci(f)} Гц; λ = ${sci(C / f)} м`);
        el.r2.set(8, 240, `діапазон: ${band(f)}`);
        el.r3.set(8, 265, `енергія фотона: ${sci(H * f)} Дж`);
      }
    },
    example: p => { const f = Math.pow(10, p.g);
      return { given: `f = ${sci(f)} Гц`, steps: [`λ = c/f = ${sci(C / f)} м`, `E = hf = ${sci(H * f)} Дж`, `Діапазон: ${band(f)}`], answer: `λ = ${sci(C / f)} м; E = ${sci(H * f)} Дж; ${band(f)}` }; },
    apply: {
      inputs: [
        { key: 'm', label: 'Задано', options: ['частота f, Гц', 'довжина хвилі λ, м'], def: 0 },
        { key: 'x', label: 'Значення (Гц або м)', unit: '', min: 1e-20, max: 1e+30, def: 2450000000 }
      ],
      calc: v => { const f = v.m ? C / v.x : v.x, l = C / f;
        return { warn: '', steps: [v.m ? `Дано: λ = ${sci(l)} м; f = c/λ = ${sci(f)} Гц` : `Дано: f = ${sci(f)} Гц; λ = c/f = ${sci(l)} м`, `Діапазон: ${band(f)}`, `E = hf = ${sci(H * f)} Дж`], result: `f = ${sci(f)} Гц; λ = ${sci(l)} м; ${band(f)}; E = ${sci(H * f)} Дж` }; },
      assumptions: [
        'Межі, взяті для картки: радіохвилі нижче 10⁹ Гц; мікрохвилі 10⁹–10¹² Гц; інфрачервоне — до 750 нм; видиме 750–400 нм; ультрафіолет 400–10 нм; рентгенівське 10 нм – 10⁻¹² м; гамма — коротше 10⁻¹² м [1].',
        'Діапазон шкали: від 3 Гц до 10²⁰ Гц; 2,45 ГГц — приклад 16.8 [1].',
        'c і h — CODATA 2022 [2].'
      ],
      limits: ['Сусідні діапазони перекриваються (радіохвилі з мікрохвилями, рентгенівське з гамма); назву біля межі визначає ще й походження випромінювання.', 'Крива зверху умовна: її густота не в масштабі довжини хвилі.'],
      mistakes: ['Вважають межі діапазонів різкими.', 'Плутають: більша частота — коротша хвиля й більша енергія фотона.'],
      refs: [{ name: 'Видиме світло', value: '400–750 нм', src: 1 }]
    },
    quiz: [
      { q: 'Найбільшу частоту має…', options: ['радіохвиля', 'гамма-випромінювання', 'видиме світло'], right: 1, why: 'Гамма — верхній край спектра [1].' },
      { q: 'Видиме світло: приблизно…', options: ['400–750 нм', '10–400 нм', '1–10 мм'], right: 0, why: 'Так визначено діапазон [1].' },
      { q: 'Енергія фотона зростає, коли…', options: ['росте λ', 'росте f', 'росте амплітуда'], right: 1, why: 'E = hf.' },
      { q: 'Мікрохвильова піч на 2,45 ГГц має λ ≈ ?', options: ['12 см', '12 мм', '1,2 м'], right: 0, why: 'λ = c/f [1].' },
      { q: 'У вакуумі всі електромагнітні хвилі мають однакову…', options: ['частоту', 'швидкість', 'довжину'], right: 1, why: 'Швидкість c [1].' }
    ],
    note: 'Пройдіть шкалу зліва направо й стежте за λ та енергією фотона.',
    related: ['fz-18-001', 'fz-18-003'],
    checked: '2026-12-25',
    sources: [{ author: 'Samuel J. Ling, Jeff Sanny, William Moebs', title: 'University Physics Volume 2, розд. 16.5 «The Electromagnetic Spectrum»', publisher: 'Houston: OpenStax', year: 2016, pages: 'Розд. 16.5, рис. 16.17; приклад 16.8', url: 'https://openstax.org/books/university-physics-volume-2/pages/16-5-the-electromagnetic-spectrum', accessed: '2026-12-25' }, { author: 'NIST', title: 'CODATA 2022 recommended values of the fundamental physical constants', publisher: 'National Institute of Standards and Technology', year: 2024, pages: 'Таблиця констант: c, h', url: 'https://www.physics.nist.gov/cuu/pdf/wall_2022.pdf', accessed: '2026-12-25' }]
  });
})();
