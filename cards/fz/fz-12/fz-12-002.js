/* Картка fz-12-002. Модель: ідеальний газ, pV = νRT, R = 8,314 Дж/(моль·К); T абсолютна, p абсолютний тиск. */
(() => {
  const fmt = x => String(+(Math.abs(x) < 1e-12 ? 0 : x).toPrecision(4)).replace('.', ',').replace(/-/g, '−');
  const num = (x, d = 2) => (Math.abs(x) < 1e-12 ? 0 : x).toFixed(d).replace('.', ',').replace(/-/g, '−');
  const st = (o, s) => { Object.assign(o.el.style, s); return o; };
  const info = (lib, svg, y) => { const q = lib.text(svg, '', 'label'); q.el.style.fill = 'var(--text)'; q.el.style.fontSize = '13px'; q.set(8, y); return q; };
  const sci = x => { if (x === 0) return '0'; const e = Math.floor(Math.log10(Math.abs(x))); return e >= -2 && e < 5 ? fmt(x) : `${fmt(x / 10 ** e)}·10^${String(e).replace('-', '−')}`; };
  const R = 8.314;
  const calc = (nu, T, V) => ({ p: nu * R * T / V });

  VYDYVO.card({
    id: 'fz-12-002',
    title: 'Рівняння стану ідеального газу',
    level: 2,
    tags: ['ідеальний газ', 'рівняння Менделєєва–Клапейрона', 'тиск', 'об’єм', 'температура'],
    desc: 'Тиск, об’єм, кількість речовини й абсолютна температура ідеального газу пов’язані одним рівнянням стану. ' +
          'Знаючи три з цих величин, можна знайти четверту. Картка показує газ у циліндрі з поршнем (модель ідеального газу; частинки лише ілюструють стан).',
    formula: '<math display="block"><mi>p</mi><mi>V</mi><mo>=</mo><mi>ν</mi><mi>R</mi><mi>T</mi></math>',
    vars: [
      ['p', 'абсолютний тиск', 'Па'],
      ['V', 'об’єм', 'м³'],
      ['ν', 'кількість речовини', 'моль'],
      ['R', 'універсальна газова стала, 8,314', 'Дж/(моль·К)'],
      ['T', 'абсолютна температура', 'К']
    ],
    params: [
      { key: 'nu', label: 'Кількість речовини ν', unit: 'моль', min: 0.1, max: 3, step: 0.1, def: 1 },
      { key: 'T', label: 'Температура T', unit: 'К', min: 200, max: 600, step: 10, def: 300 },
      { key: 'V', label: 'Об’єм V', unit: 'м³', min: 0.01, max: 0.05, step: 0.001, def: 0.025 }
    ],
    anim: {
      view: [360, 310],
      setup(svg, lib) {
        const el = { lib, svg, q: [] };
        el.gas = lib.el(svg, 'rect'); el.gas.style.fill = 'var(--accent)'; el.gas.style.fillOpacity = '0.18';
        el.w = st(lib.path(svg, ''), { stroke: 'var(--text)', strokeWidth: '3', fill: 'none' }); el.w.set([[60, 20], [60, 230], [220, 230], [220, 20]]);
        el.p = lib.el(svg, 'rect'); el.p.style.fill = 'var(--text)';
        for (let i = 0; i < 60; i++) el.q.push(lib.circle(svg, 3.5, 'bob'));
        el.bg = st(lib.line(svg, ''), { stroke: 'var(--muted)', strokeWidth: '14' }); el.bg.set(290, 40, 290, 230);
        el.bar = st(lib.line(svg, ''), { stroke: 'var(--v-force)', strokeWidth: '14' });
        lib.text(svg, 'тиск (шкала √p)', 'muted-label').set(236, 30);
        el.r1 = info(lib, svg, 262); el.r2 = info(lib, svg, 280); el.r3 = info(lib, svg, 298);
        return el;
      },
      frame(t, p, el) {
        const c = calc(p.nu, p.T, p.V), h = 200 * p.V / 0.05, top = 230 - h, N = Math.round(20 * p.nu);
        el.lib.attr(el.gas, { x: 61, y: top, width: 158, height: h });
        el.lib.attr(el.p, { x: 61, y: top - 8, width: 158, height: 8 });
        const bounce = (x, L) => { const q = ((x % (2 * L)) + 2 * L) % (2 * L); return q > L ? 2 * L - q : q; };
        const s = 40 * Math.sqrt(p.T / 300);
        el.q.forEach((q, i) => {
          if (i >= N) { q.set(-50, -50); return; }
          const a = i * 2.4, x0 = (i * 37) % 148, y0 = (i * 53) % 100;
          q.set(66 + bounce(x0 + s * Math.cos(a) * t, 148), top + 5 + bounce(y0 + s * Math.sin(a) * t, h - 10));
        });
        const pmax = calc(3, 600, 0.01).p;
        el.bar.set(290, 230, 290, 230 - 190 * Math.sqrt(c.p / pmax));
        el.r1.set(8, 262, `p = νRT/V = ${num(c.p / 1000, 1)} кПа`);
        el.r2.set(8, 280, `pV = ${num(c.p * p.V, 0)} Дж`);
        el.r3.set(8, 298, `pV/(νT) = ${num(c.p * p.V / (p.nu * p.T), 3)} Дж/(моль·К)`);
      }
    },
    example: p => {
      const c = calc(p.nu, p.T, p.V);
      return {
        given: `ν = ${fmt(p.nu)} моль; T = ${fmt(p.T)} К; V = ${fmt(p.V)} м³; R = 8,314 Дж/(моль·К)`,
        steps: [`p = νRT/V = ${fmt(p.nu)}·8,314·${fmt(p.T)}/${fmt(p.V)}`, `p = ${sci(c.p)} Па`],
        answer: `p = ${sci(c.p)} Па`
      };
    },
    apply: {
      inputs: [
        { key: 'nu', label: 'Кількість речовини ν', unit: 'моль', min: 0, max: 1000000, def: 1, from: 'nu' },
        { key: 'T', label: 'Температура T', unit: 'К', min: 0, max: 1000000, def: 300, from: 'T' },
        { key: 'V', label: 'Об’єм V', unit: 'м³', min: 0.000001, max: 1000000, def: 0.025, from: 'V' }
      ],
      calc: v => {
        const c = calc(v.nu, v.T, v.V);
        return {
          warn: '',
          steps: [
            `Дано: ν = ${fmt(v.nu)} моль; T = ${fmt(v.T)} К; V = ${fmt(v.V)} м³`,
            `Рівняння стану: p = νRT/V`,
            `p = ${sci(c.p)} Па`
          ],
          result: `p = ${sci(c.p)} Па`
        };
      },
      assumptions: [
        'pV = νRT [1].',
        'R = 8,314 Дж/(моль·К), округлене значення CODATA 8,314462618 [2].'
      ],
      limits: [
        'Модель ідеального газу годиться за малої густини й температур, значно вищих за точку кипіння [1].',
        'Поблизу зрідження та за великих тисків потрібні рівняння реального газу, наприклад Ван дер Ваальса [1].'
      ],
      mistakes: [
        'Підставляють температуру в °C замість кельвінів.',
        'Підставляють об’єм у літрах без переведення в м³.',
        'Беруть надлишковий тиск манометра замість абсолютного.'
      ],
      refs: [{ name: 'Універсальна газова стала', value: '8,314462618 Дж/(моль·К)', src: 2 }]
    },
    quiz: [
      { q: 'T та ν сталі, об’єм зменшили вдвічі. Тиск…', options: ['зменшиться вдвічі', 'зросте вдвічі', 'не зміниться'], right: 1, why: 'p = νRT/V [1].' },
      { q: 'V та ν сталі, абсолютну температуру збільшили в 3 рази. Тиск…', options: ['зросте в 3 рази', 'зросте в 9 разів', 'не зміниться'], right: 0, why: 'p пропорційний T [1].' },
      { q: 'У яких одиницях треба брати T?', options: ['°C', 'К', 'будь-яких'], right: 1, why: 'T абсолютна [1].' },
      { q: 'ν = 2 моль замість 1 за тих самих T і V. Тиск…', options: ['удвічі більший', 'удвічі менший', 'такий самий'], right: 0, why: 'p пропорційний ν [1].' },
      { q: 'Коли модель ідеального газу найгірша?', options: ['За малої густини', 'Поблизу зрідження', 'За кімнатних умов для повітря'], right: 1, why: 'Там істотні взаємодії молекул [1].' }
    ],
    note: 'Відношення pV/(νT) не залежить від положення повзунків і дорівнює R.',
    related: ['fz-12-001', 'fz-12-004'],
    checked: '2026-12-23',
    sources: [{ author: 'Samuel J. Ling, Jeff Sanny, William Moebs', title: 'University Physics Volume 2, розд. 2.1 «Molecular Model of an Ideal Gas»', publisher: 'Houston: OpenStax', year: 2016, pages: 'Розд. 2.1, рівняння 2.3', url: 'https://openstax.org/books/university-physics-volume-2/pages/2-1-molecular-model-of-an-ideal-gas', accessed: '2026-12-23' }, { author: 'P. J. Mohr, D. B. Newell, B. N. Taylor, E. Tiesinga', title: 'CODATA recommended values of the fundamental physical constants: 2022', publisher: 'NIST / J. Phys. Chem. Ref. Data', year: 2024, pages: 'Таблиці XXXII–XXXIII, R', url: 'https://physics.nist.gov/cuu/pdf/JPCRD2022CODATA.pdf', accessed: '2026-12-23' }]
  });
})();
