VYDYVO.controls = (() => {
  let state = {};
  const digits = step => { const s = String(step), m = /^([\d.]*)e-(\d+)$/.exec(s);
    return m ? +m[2] + (m[1].split('.')[1] || '').length : (s.split('.')[1] || '').length; };
  const comma = (v, step) => v.toFixed(digits(step)).replace('.', ',');

  function build(box, params, onInput) {
    state = {};
    box.textContent = '';
    for (const p of params || []) {
      state[p.key] = p.def;
      const row = document.createElement('div');
      row.className = 'param';
      const label = document.createElement('span');
      label.textContent = p.label;
      const num = document.createElement('input');
      const range = document.createElement('input');
      num.type = 'number'; range.type = 'range';
      for (const el of [num, range]) {
        Object.assign(el, { min: p.min, max: p.max, step: p.step, value: p.def });
        el.setAttribute('aria-label', `${p.label}, ${p.unit}${el === num ? ' (число)' : ' (повзунок)'}`);
      }
      const unit = document.createElement('output');
      unit.textContent = comma(p.def, p.step) + ' ' + p.unit;
      const apply = (raw, source) => {
        const n = parseFloat(raw);
        if (!Number.isFinite(n)) return;
        const v = +Math.min(p.max, Math.max(p.min, n)).toFixed(digits(p.step));
        state[p.key] = v;
        unit.textContent = comma(v, p.step) + ' ' + p.unit;
        if (source !== num) num.value = v;
        if (source !== range) range.value = v;
        onInput(p.key, v);
      };
      range.addEventListener('input', () => apply(range.value, range));
      num.addEventListener('input', () => {
        const n = parseFloat(num.value);
        if (n >= p.min && n <= p.max) apply(n, num);
      });
      num.addEventListener('change', () => {
        apply(num.value, null);
        num.value = state[p.key];
      });
      row.append(label, num, unit, range);
      box.appendChild(row);
    }
  }
  return { build, values: () => ({ ...state }) };
})();
