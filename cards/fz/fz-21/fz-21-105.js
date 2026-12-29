/* Картка fz-21-105. Модель: λ = hc/ΔE; N = P/ΔE; Δf = c/(2L). Накачування та інверсія в анімації умовні. */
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
  const H = 6.62607015e-34, C = 299792458, QE = 1.602176634e-19, ME = 9.1093837139e-31;
  const steps = (dE, P, L) => { const J = dE * QE; return [`λ = hc/ΔE = ${fmt(H * C / J * 1e9)} нм`, `N = P/ΔE = ${sci(P)}/(${fmt(dE)}·1,602·10⁻¹⁹) = ${sci(P / J)} фотонів за секунду`, `Δf = c/(2L) = 299 792 458/(2·${fmt(L)}) = ${sci(C / (2 * L))} Гц`]; };
  const answer = (dE, P, L) => `λ = ${fmt(H * C / (dE * QE) * 1e9)} нм; N = ${sci(P / (dE * QE))} с⁻¹; Δf = ${sci(C / (2 * L))} Гц`;

  VYDYVO.card({
    id: 'fz-21-105',
    title: 'Лазер: вимушене випромінювання',
    level: 3,
    tags: ['лазер', 'вимушене випромінювання', 'інверсія населеностей', 'накачування', 'резонатор'],
    desc: 'Накачування переводить атоми у збуджений стан. Коли таких атомів більшість, один фотон змушує збуджений атом випустити другий такий самий, і між дзеркалами наростає лавина. Частина світла виходить крізь напівпрозоре дзеркало. Межі: схема рівнів спрощена.',
    formula: '<math display="block"><mtable><mtr><mtd><mi>λ</mi><mo>=</mo><mfrac><mrow><mi>h</mi><mi>c</mi></mrow><mrow><mi>Δ</mi><mi>E</mi></mrow></mfrac></mtd></mtr><mtr><mtd><mi>Δ</mi><mi>f</mi><mo>=</mo><mfrac><mi>c</mi><mrow><mn>2</mn><mi>L</mi></mrow></mfrac></mtd></mtr></mtable></math>',
    vars: [['ΔE', 'різниця енергій рівнів', 'еВ'], ['λ', 'довжина хвилі', 'м'], ['P', 'потужність променя', 'Вт'], ['N', 'фотонів за секунду', 'с⁻¹'], ['L', 'довжина резонатора', 'м'], ['Δf', 'відстань між модами', 'Гц']],
    params: [
      { key: 'P', label: 'Накачування (умовне)', unit: '', min: 0, max: 10, step: 1, def: 7 },
      { key: 'R', label: 'Відбивність вихідного дзеркала', unit: '%', min: 50, max: 99, step: 1, def: 95 },
      { key: 'L', label: 'Довжина резонатора L', unit: 'м', min: 0.1, max: 1, step: 0.05, def: 0.5 }
    ],
    anim: {
      view: [360, 380],
      setup(svg, lib) {
        const el = { a: [], f: [], o: [] };
        el.m1 = ln(lib, svg, 'var(--text)', 5); el.m2 = ln(lib, svg, '#0891b2', 5);
        for (let i = 0; i < 24; i++) el.a.push(dot(lib, svg, 6, 'var(--muted)'));
        for (let i = 0; i < 30; i++) el.f.push(dot(lib, svg, 3.5, '#dc2626'));
        for (let i = 0; i < 8; i++) el.o.push(dot(lib, svg, 3.5, '#dc2626'));
        el.beam = ln(lib, svg, '#dc2626', 6);
        cap(lib, svg, 'дзеркало 100 %', 8, 40); cap(lib, svg, 'вихідне', 290, 40); cap(lib, svg, 'жовті атоми — збуджені', 8, 232);
        el.r1 = info(lib, svg); el.r2 = info(lib, svg); el.r3 = info(lib, svg);
        return el;
      },
      frame(t, p, el) {
        const xR = 110 + p.L * 210, x1 = 30, ex = p.P / 10, inv = ex > 0.5, gain = inv ? (ex - 0.5) * 2 * (p.R / 100) : 0, lase = gain > 0.2;
        el.m1.set([[x1, 56], [x1, 200]]); el.m2.set([[xR, 56], [xR, 200]]);
        const nex = Math.round(24 * ex);
        el.a.forEach((q, i) => { q.set(x1 + 14 + (i % 8) * (xR - x1 - 28) / 7, 78 + Math.floor(i / 8) * 50); q.el.style.fill = (i * 7) % 24 < nex ? '#f59e0b' : 'var(--muted)'; });
        const n = lase ? Math.round(30 * Math.min(1, gain)) : (p.P > 0 ? 3 : 0), W = xR - x1;
        el.f.forEach((q, i) => { q.el.style.display = i < n ? '' : 'none'; const s = (t * 160 + i * 47) % (2 * W), x = x1 + (s < W ? s : 2 * W - s); q.set(x, lase ? 103 + (i % 3) * 50 : 70 + ((i * 37) % 130) + (s / 8) * (i % 2 ? 1 : -1) * 0.3); });
        const out = lase ? Math.min(8, Math.max(1, Math.round(n * (1 - p.R / 100) * 3))) : 0;
        el.o.forEach((q, i) => { q.el.style.display = i < out ? '' : 'none'; q.set(xR + (t * 160 + i * 31) % Math.max(20, 355 - xR), 103 + (i % 3) * 50); });
        el.beam.set(lase ? [[xR + 4, 153], [356, 153]] : []); el.beam.el.style.opacity = String(Math.min(1, 0.15 + gain * (100 - p.R) / 20));
        el.r1.set(8, 270, `збуджених атомів: ${Math.round(ex * 100)} %`);
        el.r2.set(8, 296, !inv ? 'інверсії немає: лавини нема' : lase ? 'інверсія: наростає лавина, іде промінь' : 'інверсія мала порівняно з втратами');
        el.r3.set(8, 322, `Δf = c/(2L) = ${sci(C / (2 * p.L))} Гц`);
      }
    },
    example: p => ({ given: `ΔE = 1,96 еВ (умовне); P = 0,001 Вт; L = ${fmt(p.L)} м`, steps: steps(1.96, 0.001, p.L), answer: answer(1.96, 0.001, p.L) }),
    apply: {
      inputs: [
        { key: 'dE', label: 'Різниця енергій ΔE', unit: 'еВ', min: 0.001, max: 1e+5, def: 1.96 },
        { key: 'P', label: 'Потужність променя P', unit: 'Вт', min: 0, max: 1e+15, def: 0.001 },
        { key: 'L', label: 'Довжина резонатора L', unit: 'м', min: 1e-6, max: 1e+4, def: 0.5 }
      ],
      calc: v => ({ warn: '', steps: [`Дано: ΔE = ${fmt(v.dE)} еВ; P = ${sci(v.P)} Вт; L = ${fmt(v.L)} м`, ...steps(v.dE, v.P, v.L)], result: answer(v.dE, v.P, v.L) }),
      assumptions: ['Вимушене випромінювання дає фотон тієї ж енергії; потрібна інверсія населеностей [1].', 'Частоти мод f_m = mc/(2l), тому відстань між ними c/(2L) [2].', 'λ = hc/ΔE; h, c, e — за таблицею NIST [3].', 'Накачування, поріг і населеності в анімації умовні.', 'Показник заломлення середовища прийнято 1.'],
      limits: ['Схема рівнів спрощена.', 'Втрати, крім вихідного дзеркала, не враховано.', 'Числа в калькуляторі не залежать від накачування.'],
      mistakes: ['Вважають, що лазер працює без інверсії населеностей.', 'Плутають вимушене випромінювання зі спонтанним.'],
      refs: [{ name: 'Довжини хвиль лазерів CD / DVD / Blu-ray', value: '780 / 650 / 405 нм', src: 1 }]
    },
    quiz: [
      { q: 'Фотон після вимушеного випромінювання…', options: ['такий самий, як той, що спричинив', 'іншої частоти'], right: 0, why: '[1].' },
      { q: 'Інверсія населеностей — це коли…', options: ['збуджених атомів більшість', 'збуджених атомів немає'], right: 0, why: '[1].' },
      { q: 'Навіщо дзеркала?', options: ['щоб світло багато разів проходило середовище', 'щоб змінити колір'], right: 0, why: 'Зворотний зв’язок [1].' },
      { q: 'Резонатор удвічі довший. Відстань між модами…', options: ['удвічі менша', 'удвічі більша'], right: 0, why: 'Δf = c/(2L) [2].' },
      { q: 'Більша ΔE дає світло з λ…', options: ['меншою', 'більшою'], right: 0, why: 'λ = hc/ΔE.' }
    ],
    related: ['fz-21-002', 'fz-21-003'],
    checked: '2026-12-28',
    sources: [{ author: 'Samuel J. Ling, Jeff Sanny, William Moebs', title: 'University Physics Volume 3, розд. 8.6 «Lasers»', publisher: 'Houston: OpenStax', year: 2016, pages: 'Вимушене випромінювання, інверсія, лазерні диски', url: 'https://openstax.org/books/university-physics-volume-3/pages/8-6-lasers', accessed: '2026-12-27' }, { author: 'Chris Lee', title: 'Optical Communications, розд. 3.2 «Optical cavities»', publisher: 'Engineering LibreTexts', pages: 'Моди резонатора', url: 'https://eng.libretexts.org/Courses/Fontys_University_of_Applied_Sciences/Optical_Communications/03%3A_Lasers_and_amplifiers/3.02%3A_Optical_cavities', accessed: '2026-12-28' }, { author: 'National Institute of Standards and Technology', title: 'Fundamental Physical Constants, Complete Listing', publisher: 'National Institute of Standards and Technology', pages: 'h, c, e, m_e, k, σ, b', url: 'https://physics.nist.gov/cuu/Constants/Table/allascii.txt', accessed: '2026-12-28' }]
  });
})();
