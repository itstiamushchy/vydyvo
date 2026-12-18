/* Осі та графік функції. box = {x, y, w, h} у координатах сцени, ranges = {xmin, xmax, ymin, ymax}. */
(() => {
  const lib = VYDYVO.lib;
  let clipId = 0;
  const fmt = v => String(+v.toFixed(2)).replace('.', ',');

  lib.axes = (svg, box, r) => {
    const g = lib.el(svg, 'g', 'axes');
    const toXY = (x, y) => [
      box.x + (x - r.xmin) / (r.xmax - r.xmin) * box.w,
      box.y + box.h - (y - r.ymin) / (r.ymax - r.ymin) * box.h
    ];
    const [ox, oy] = toXY(Math.min(Math.max(0, r.xmin), r.xmax), Math.min(Math.max(0, r.ymin), r.ymax));
    const ln = (x1, y1, x2, y2) => { const l = lib.el(g, 'line'); lib.attr(l, { x1, y1, x2, y2 }); };
    ln(box.x, oy, box.x + box.w, oy);
    ln(ox, box.y, ox, box.y + box.h);
    const tick = (x, y, str, dx, dy) => {
      const t = lib.el(g, 'text', 'tick'); lib.attr(t, { x: x + dx, y: y + dy }); t.textContent = str;
    };
    tick(box.x, oy, fmt(r.xmin), 0, 14);
    tick(box.x + box.w, oy, fmt(r.xmax), -8, 14);
    tick(ox, box.y + box.h, fmt(r.ymin), 4, 0);
    tick(ox, box.y, fmt(r.ymax), 4, 10);
    return { el: g, box, ranges: r, toXY };
  };

  lib.plot = (axes, cls) => {
    const svg = axes.el.parentNode;
    const id = 'vydyvo-clip-' + (++clipId);
    const clip = lib.el(svg, 'clipPath'); clip.setAttribute('id', id);
    const rect = lib.el(clip, 'rect');
    lib.attr(rect, { x: axes.box.x, y: axes.box.y, width: axes.box.w, height: axes.box.h });
    const el = lib.el(svg, 'path', 'plot ' + (cls || ''));
    lib.attr(el, { fill: 'none', 'clip-path': `url(#${id})` });
    const N = 240, { xmin, xmax } = axes.ranges;
    return { el, set(fn) {
      let d = '', pen = false;
      for (let i = 0; i <= N; i++) {
        const x = xmin + (xmax - xmin) * i / N, y = fn(x);
        if (!Number.isFinite(y)) { pen = false; continue; }
        const [px, py] = axes.toXY(x, y);
        d += (pen ? 'L' : 'M') + px.toFixed(2) + ' ' + py.toFixed(2);
        pen = true;
      }
      el.setAttribute('d', d);
    } };
  };
})();
