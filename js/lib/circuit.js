/* Електричні схеми: резистор і джерело. Виводи розташовані в точках (x1, y1) та (x2, y2). */
(() => {
  const lib = VYDYVO.lib;

  lib.resistor = (svg, cls) => {
    const el = lib.el(svg, 'path', 'resistor ' + (cls || ''));
    el.setAttribute('fill', 'none');
    return { el, set(x1, y1, x2, y2) {
      const dx = x2 - x1, dy = y2 - y1, len = Math.hypot(dx, dy);
      if (len < 1) { el.setAttribute('d', ''); return; }
      const ux = dx / len, uy = dy / len, nx = -uy, ny = ux;
      const a = Math.max(0, (len - 40) / 2), b = a + 40, w = 7;
      const P = (s, k) => (x1 + ux * s + nx * k).toFixed(2) + ' ' + (y1 + uy * s + ny * k).toFixed(2);
      el.setAttribute('d', `M${P(0, 0)}L${P(a, 0)}L${P(a, w)}L${P(b, w)}L${P(b, -w)}L${P(a, -w)}L${P(a, 0)}M${P(b, 0)}L${P(len, 0)}`);
    } };
  };

  lib.source = (svg, cls) => {
    const el = lib.el(svg, 'path', 'source ' + (cls || ''));
    el.setAttribute('fill', 'none');
    return { el, set(x1, y1, x2, y2) {
      const dx = x2 - x1, dy = y2 - y1, len = Math.hypot(dx, dy);
      if (len < 1) { el.setAttribute('d', ''); return; }
      const ux = dx / len, uy = dy / len, nx = -uy, ny = ux, m = len / 2;
      const P = (s, k) => (x1 + ux * s + nx * k).toFixed(2) + ' ' + (y1 + uy * s + ny * k).toFixed(2);
      el.setAttribute('d', `M${P(0, 0)}L${P(m - 4, 0)}M${P(m - 4, 14)}L${P(m - 4, -14)}M${P(m + 4, 8)}L${P(m + 4, -8)}M${P(m + 4, 0)}L${P(len, 0)}`);
    } };
  };
})();
