/* Графічні примітиви: лінія, коло, ламана, вектор, підпис. */
VYDYVO.lib = (() => {
  const make = (parent, tag, cls) => {
    const el = document.createElementNS('http://www.w3.org/2000/svg', tag);
    if (cls) el.setAttribute('class', cls);
    parent.appendChild(el);
    return el;
  };
  const attr = (el, o) => { for (const k in o) el.setAttribute(k, o[k]); };

  return {
    el: make, attr,
    path(svg, cls) {
      const el = make(svg, 'path', cls);
      el.setAttribute('fill', 'none');
      return { el, set: pts => el.setAttribute('d', pts && pts.length
        ? 'M' + pts.map(q => q[0] + ' ' + q[1]).join('L') : '') };
    },
    line(svg, cls) {
      const el = make(svg, 'line', cls);
      return { el, set: (x1, y1, x2, y2) => attr(el, { x1, y1, x2, y2 }) };
    },
    circle(svg, r, cls) {
      const el = make(svg, 'circle', cls);
      el.setAttribute('r', r);
      return { el, set: (cx, cy) => attr(el, { cx, cy }) };
    },
    text(svg, str, cls) {
      const el = make(svg, 'text', cls);
      el.textContent = str;
      return { el, set: (x, y, s) => { attr(el, { x, y }); if (s !== undefined) el.textContent = s; } };
    },
    arrow(svg, label, cls) {
      const g = make(svg, 'g', 'arrow ' + (cls || ''));
      const shaft = make(g, 'line'), head = make(g, 'path'), name = make(g, 'text');
      name.textContent = label;
      return {
        el: g,
        set(x, y, dx, dy) {
          const len = Math.hypot(dx, dy);
          g.style.display = len < 4 ? 'none' : '';
          if (len < 4) return;
          const ux = dx / len, uy = dy / len, ex = x + dx, ey = y + dy;
          const bx = ex - ux * 9, by = ey - uy * 9;
          attr(shaft, { x1: x, y1: y, x2: bx, y2: by });
          attr(head, { d: `M${ex} ${ey}L${bx - uy * 5} ${by + ux * 5}L${bx + uy * 5} ${by - ux * 5}Z` });
          attr(name, { x: ex + ux * 6 + 2, y: ey + uy * 12 });
        }
      };
    }
  };
})();
