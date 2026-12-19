/* Картка fz-05-001. Модель: брусок маси m на горизонтальній поверхні; сила F лінійно зростає від 0 до F_макс за 5 с; f_s ≤ μs·N; f_k = μk·N; N = m·g, g = 9,8 м/с². */
(() => {
  const G = 9.8, TR = 5, TC = 6.5;
  const fmt = x => String(+(Math.abs(x) < 1e-9 ? 0 : x).toPrecision(4)).replace('.', ',').replace('-', '−');
  const num = (x, d = 1) => (Math.abs(x) < 1e-9 ? 0 : x).toFixed(d).replace('.', ',').replace('-', '−');
  const st = (o, s) => { Object.assign(o.el.style, s); return o; };
  const GB = { x: 44, y: 152, w: 286, h: 90 };
  const mk3 = p => { const N = p.m * G, mk = Math.min(p.muk, p.mus); return { N, fs: p.mus * N, fk: mk * N, muk: mk }; };

  VYDYVO.card({
    id: 'fz-05-001',
    title: 'Тертя спокою і ковзання',
    level: 1,
    tags: ['динаміка', 'тертя', 'тертя спокою', 'тертя ковзання', 'коефіцієнт тертя'],
    desc: 'Поки брусок нерухомий, сила тертя спокою зрівноважує прикладену силу: f = F, але не більше максимуму μ_s·N. ' +
          'Коли F перевищує цей поріг, брусок ковзає, і сила тертя стає майже сталою f_k = μ_k·N, меншою за поріг, бо μ_k < μ_s. ' +
          'Картка плавно збільшує силу тяги й будує графік f(F): зростання до порога, потім спад до рівня ковзання. ' +
          'Модель: горизонтальна поверхня, N = mg, g = 9,8 м/с², сухе тертя без залежності від швидкості.',
    formula: '<math display="block"><msub><mi>f</mi><mi>s</mi></msub><mo>≤</mo><msub><mi>μ</mi><mi>s</mi></msub><mi>N</mi><mo>,</mo><mspace width="1em"/><msub><mi>f</mi><mi>k</mi></msub><mo>=</mo><msub><mi>μ</mi><mi>k</mi></msub><mi>N</mi><mo>,</mo><mspace width="1em"/><mi>N</mi><mo>=</mo><mi>m</mi><mi>g</mi></math>',
    vars: [
      ['m', 'маса бруска', 'кг'],
      ['μ_s, μ_k', 'коефіцієнти тертя спокою й ковзання (μ_k < μ_s)', '—'],
      ['N', 'сила нормальної реакції, N = mg', 'Н'],
      ['F', 'сила тяги', 'Н'],
      ['f', 'сила тертя', 'Н']
    ],
    params: [
      { key: 'm',    label: 'Маса бруска m', unit: 'кг', min: 1, max: 20, step: 1, def: 5 },
      { key: 'mus',  label: 'Коефіцієнт тертя спокою μ_s', unit: '', min: 0.2, max: 1, step: 0.05, def: 0.6 },
      { key: 'muk',  label: 'Коефіцієнт тертя ковзання μ_k', unit: '', min: 0.1, max: 0.9, step: 0.05, def: 0.4 },
      { key: 'Fmax', label: 'Максимальна сила тяги F', unit: 'Н', min: 10, max: 250, step: 5, def: 60 }
    ],
    anim: {
      view: [360, 334],
      setup(svg, lib) {
        const el = { lib, svg, sig: '' };
        el.floor = st(lib.line(svg, ''), { stroke: 'var(--muted)', strokeWidth: '3' }); el.floor.set(0, 100, 360, 100);
        el.b = st(lib.path(svg, ''), { fill: 'var(--accent)', fillOpacity: '0.25', stroke: 'var(--accent)', strokeWidth: '2.5' });
        el.fa = lib.arrow(svg, 'F', 'force'); el.ff = lib.arrow(svg, 'f', 'force');
        lib.text(svg, 'f, Н', 'muted-label').set(6, GB.y - 8);
        lib.text(svg, 'F, Н', 'muted-label').set(GB.x + GB.w - 24, GB.y + GB.h + 28);
        el.full = st(lib.path(svg, ''), { stroke: 'var(--muted)', strokeWidth: '2', strokeDasharray: '5 4' });
        el.part = st(lib.path(svg, ''), { stroke: 'var(--accent)', strokeWidth: '3.5' });
        el.dot = lib.circle(svg, 5, ''); el.dot.el.style.fill = 'var(--v-force)';
        const mk = () => { const q = lib.text(svg, '', 'label'); q.el.style.fill = 'var(--text)'; q.el.style.fontSize = '13px'; return q; };
        el.r1 = mk(); el.r2 = mk(); el.r3 = mk();
        return el;
      },
      frame(t, p, el) {
        const { svg, lib } = el, q = mk3(p), tau = t % TC, tr = Math.min(tau, TR), k = p.Fmax / TR, F = k * tr;
        const moves = p.Fmax > q.fs, t0 = q.fs / k;
        const xAt = s => s <= t0 ? 0 : (k / 6 * (s * s * s - t0 * t0 * t0) - k * t0 * t0 / 2 * (s - t0) - q.fk * (s - t0) * (s - t0) / 2) / p.m;
        const xend = moves ? xAt(TR) : 0, pxm = xend > 0 ? Math.min(40, 120 / xend) : 40;
        const x = xAt(tr), bx = 110 + pxm * x, slid = F > q.fs, f = slid ? q.fk : F;
        const ymax = Math.max(1, Math.ceil(Math.max(Math.min(p.Fmax, q.fs), q.fk) * 1.1));
        const sig = [p.Fmax, ymax].join('|');
        if (el.sig !== sig) {
          if (el.ax) el.ax.el.remove();
          el.ax = lib.axes(svg, GB, { xmin: 0, xmax: p.Fmax, ymin: 0, ymax });
          el.sig = sig;
          for (const o of [el.full, el.part, el.dot]) svg.appendChild(o.el);
        }
        const P = (a, b) => el.ax.toXY(a, b);
        const pts = Fc => { const r = [P(0, 0)]; if (Fc <= q.fs) r.push(P(Fc, Fc)); else r.push(P(q.fs, q.fs), P(q.fs, q.fk), P(Fc, q.fk)); return r; };
        el.full.set(pts(p.Fmax)); el.part.set(pts(F)); el.dot.set(...P(F, f));
        el.b.set([[bx - 24, 64], [bx + 24, 64], [bx + 24, 100], [bx - 24, 100], [bx - 24, 64]]);
        el.fa.set(bx + 24, 80, 0.4 * F, 0); el.ff.set(bx, 94, -0.4 * f, 0);
        for (const o of [el.b, el.fa, el.ff]) svg.appendChild(o.el);
        el.r1.set(8, 290, `F = ${num(F)} Н;  поріг μ_s·N = ${num(q.fs)} Н;  μ_k·N = ${num(q.fk)} Н`);
        el.r2.set(8, 308, `сила тертя f = ${num(f)} Н`);
        el.r3.set(8, 326, slid ? 'F > μ_s·N: брусок ковзає, f = μ_k·N' : 'F ≤ μ_s·N: спокій, f = F');
      }
    },
    example: p => {
      const q = mk3(p), F = p.Fmax, slid = F > q.fs;
      return {
        given: `m = ${fmt(p.m)} кг; μ_s = ${fmt(p.mus)}; μ_k = ${fmt(q.muk)}; F = ${fmt(F)} Н; g = 9,8 м/с²`,
        steps: [
          `Нормальна реакція: N = mg = ${fmt(p.m)}·9,8 = ${fmt(q.N)} Н`,
          `Поріг спокою: f_s,max = μ_s·N = ${fmt(p.mus)}·${fmt(q.N)} = ${fmt(q.fs)} Н`,
          slid ? `F = ${fmt(F)} Н > ${fmt(q.fs)} Н: брусок ковзає, f_k = μ_k·N = ${fmt(q.fk)} Н` : `F = ${fmt(F)} Н ≤ ${fmt(q.fs)} Н: брусок стоїть, f = F = ${fmt(F)} Н`
        ],
        answer: slid ? `f = ${fmt(q.fk)} Н; брусок зрушить` : `f = ${fmt(F)} Н; брусок не зрушить`
      };
    },
    apply: {
      inputs: [
        { key: 'm', label: 'Маса бруска m', unit: 'кг', min: 0.001, max: 1000000, def: 5, from: 'm' },
        { key: 'mus', label: 'Коефіцієнт тертя спокою μ_s', unit: '', min: 0, max: 5, def: 0.6, from: 'mus' },
        { key: 'muk', label: 'Коефіцієнт тертя ковзання μ_k', unit: '', min: 0, max: 5, def: 0.4, from: 'muk' },
        { key: 'F', label: 'Сила тяги F', unit: 'Н', min: 0, max: 1000000, def: 40 }
      ],
      calc: v => {
        const N = v.m * G, fs = v.mus * N, fk = v.muk * N, slid = v.F > fs, f = slid ? fk : v.F, a = slid ? (v.F - fk) / v.m : 0;
        return {
          warn: v.muk > v.mus ? 'Зазвичай μ_k менший за μ_s; перевірте введені значення.' : '',
          steps: [
            `Дано: m = ${fmt(v.m)} кг; μ_s = ${fmt(v.mus)}; μ_k = ${fmt(v.muk)}; F = ${fmt(v.F)} Н`,
            `N = mg = ${fmt(v.m)}·9,8 = ${fmt(N)} Н`,
            `Поріг спокою: f_s,max = μ_s·N = ${fmt(fs)} Н`,
            slid ? `F > f_s,max: брусок ковзає; f = μ_k·N = ${fmt(fk)} Н; a = (F − f)/m = ${fmt(a)} м/с²` : `F ≤ f_s,max: брусок нерухомий; f = F = ${fmt(v.F)} Н`
          ],
          result: slid ? `f = ${fmt(f)} Н (ковзання); брусок зрушить, a = ${fmt(a)} м/с²` : `f = ${fmt(f)} Н (спокій); брусок не зрушить`
        };
      },
      assumptions: [
        'Горизонтальна рівна поверхня: N = mg; сила тяги горизонтальна.',
        'Сила тертя спокою f_s ≤ μ_s·N, сила тертя ковзання f_k = μ_k·N [1].',
        'Тертя ковзання при невеликих швидкостях майже не залежить від швидкості [1].',
        'g = 9,8 м/с².'
      ],
      limits: [
        'Коефіцієнти μ залежать від матеріалів і стану поверхонь; їх треба брати для конкретної пари матеріалів з довідника, а не припускати.',
        'Якщо сила тяги не горизонтальна, N змінюється, і формули треба переписати.',
        'На нахиленій поверхні N = mg·cosα, а не mg.'
      ],
      mistakes: [
        'Беруть f = μ_s·N завжди: це лише максимум тертя спокою [1].',
        'Вважають, що тертя спокою завжди дорівнює μ_s·N, а не прикладеній силі.',
        'Підставляють μ_s замість μ_k після початку ковзання.',
        'Забувають, що μ_k < μ_s: тертя падає після зсуву [1].'
      ],
      refs: [
        { name: 'Тертя спокою', value: 'f_s ≤ μ_s·N', src: 1 },
        { name: 'Тертя ковзання', value: 'f_k = μ_k·N', src: 1 },
        { name: 'Співвідношення', value: 'μ_k < μ_s', src: 1 }
      ]
    },
    quiz: [
      { q: 'm = 5 кг, μ_s = 0,6, g = 9,8. Яка максимальна сила тертя спокою?',
        options: ['19,6 Н', '29,4 Н', '49 Н', '3 Н'], right: 1,
        why: 'f_s,max = μ_s·mg = 0,6·5·9,8 = 29,4 Н [1].' },
      { q: 'Для тих самих даних тягнуть із силою 20 Н. Яка сила тертя?',
        options: ['0', '20 Н', '29,4 Н', '19,6 Н'], right: 1,
        why: '20 Н < 29,4 Н: брусок стоїть, f = F = 20 Н [1].' },
      { q: 'Тягнуть із силою 40 Н (μ_k = 0,4). Яка сила тертя?',
        options: ['40 Н', '29,4 Н', '19,6 Н', '0'], right: 2,
        why: '40 Н > 29,4 Н: брусок ковзає; f_k = μ_k·mg = 0,4·5·9,8 = 19,6 Н.' },
      { q: 'Як співвідносяться коефіцієнти тертя спокою й ковзання зазвичай?',
        options: ['μ_k > μ_s', 'μ_k = μ_s завжди', 'μ_k < μ_s', 'Вони не пов’язані з нормальною реакцією'], right: 2,
        why: 'Коефіцієнти кінетичного тертя менші за відповідні коефіцієнти спокою [1].' },
      { q: 'Чому дорівнює сила тертя спокою, поки брусок не зрушив?',
        options: ['Завжди μ_s·N', 'Прикладеній силі F', 'Нулю', 'μ_k·N'], right: 1,
        why: 'Тертя спокою підлаштовується під F до межі μ_s·N [1].' }
    ],
    note: 'Графік показує головне: сила тертя росте разом із силою тяги до порога μ_s·N, а потім різко падає до μ_k·N. Тому зрушити брусок важче, ніж утримувати його ковзання [1].',
    checked: '2026-12-19',
    sources: [{
      author: 'William Moebs, Samuel J. Ling, Jeff Sanny',
      title: 'University Physics Volume 1, розд. 6.2 «Friction»',
      publisher: 'Houston: OpenStax',
      year: 2016,
      pages: 'Розд. 6.2, рівняння 6.1–6.2, рис. 6.11',
      url: 'https://openstax.org/books/university-physics-volume-1/pages/6-2-friction',
      accessed: '2026-12-19'
    }]
  });
})();
