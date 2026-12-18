/* Механіка: пружина та опора. */
(() => {
  const lib = VYDYVO.lib;

  lib.spring = (svg, cls) => {
    const el = lib.el(svg, 'path', 'spring ' + (cls || ''));
    el.setAttribute('fill', 'none');
    return { el, set(x1, y1, x2, y2) {
      const dx = x2 - x1, dy = y2 - y1, len = Math.hypot(dx, dy);
      if (len < 1) { el.setAttribute('d', ''); return; }
      const ux = dx / len, uy = dy / len, nx = -uy, ny = ux;
      const lead = Math.min(12, len * 0.15), n = 10, amp = 8;
      const pts = [[x1, y1], [x1 + ux * lead, y1 + uy * lead]];
      const body = len - 2 * lead;
      for (let i = 0; i < n; i++) {
        const s = lead + body * (i + 0.5) / n, k = i % 2 ? -amp : amp;
        pts.push([x1 + ux * s + nx * k, y1 + uy * s + ny * k]);
      }
      pts.push([x2 - ux * lead, y2 - uy * lead], [x2, y2]);
      el.setAttribute('d', 'M' + pts.map(q => q[0].toFixed(2) + ' ' + q[1].toFixed(2)).join('L'));
    } };
  };

  /* type: 'pin' (шарнірно-нерухома), 'roller' (шарнірно-рухома), 'fixed' (затиснення).
     Точка опори — (x, y); angle у градусах повертає опору. */
  lib.support = (svg, type) => {
    const g = lib.el(svg, 'g', 'support ' + type);
    const ln = (x1, y1, x2, y2) => { const l = lib.el(g, 'line'); lib.attr(l, { x1, y1, x2, y2 }); };
    const poly = pts => { const p = lib.el(g, 'path'); p.setAttribute('d', 'M' + pts.map(q => q.join(' ')).join('L') + 'Z'); };
    if (type === 'fixed') {
      ln(0, -20, 0, 20);
      for (let y = -16; y <= 20; y += 8) ln(0, y, -10, y + 8);
    } else {
      poly([[0, 0], [-12, 20], [12, 20]]);
      if (type === 'roller') {
        const c1 = lib.el(g, 'circle'); lib.attr(c1, { cx: -6, cy: 24, r: 4 });
        const c2 = lib.el(g, 'circle'); lib.attr(c2, { cx: 6, cy: 24, r: 4 });
        ln(-18, 28, 18, 28);
      } else {
        ln(-18, 20, 18, 20);
        for (let x = -18; x <= 12; x += 8) ln(x, 20, x - 6, 28);
      }
    }
    return { el: g, set: (x, y, angle) => g.setAttribute('transform', `translate(${x} ${y}) rotate(${angle || 0})`) };
  };
})();
