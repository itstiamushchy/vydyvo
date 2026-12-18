/* Локальне збереження з обробкою відмов. Ключі мають префікс «vydyvo.». Дані не передаються назовні. */
VYDYVO.storage = (() => {
  const P = 'vydyvo.';
  const mem = {};                       // запасне сховище, якщо localStorage недоступне
  let ls = null;
  try { ls = window.localStorage; ls.setItem(P + 'test', '1'); ls.removeItem(P + 'test'); }
  catch (e) { ls = null; }

  const get = (key, def) => {
    try {
      const raw = (P + key) in mem ? mem[P + key] : ls && ls.getItem(P + key);
      return raw == null ? def : JSON.parse(raw);
    } catch (e) { return def; }
  };
  const set = (key, v) => {
    const raw = JSON.stringify(v);
    try { if (ls) { ls.setItem(P + key, raw); delete mem[P + key]; return; } } catch (e) { /* квота або заборона */ }
    mem[P + key] = raw;
  };
  const list = key => { const a = get(key, []); return Array.isArray(a) ? a : []; };
  const toggle = (key, id, on) => {
    const a = list(key), i = a.indexOf(id), has = i >= 0;
    const want = on === undefined ? !has : !!on;
    if (want && !has) a.push(id);
    if (!want && has) a.splice(i, 1);
    set(key, a);
    return want;
  };

  const clear = () => {
    for (const k of Object.keys(mem)) delete mem[k];
    try { if (ls) Object.keys(ls).filter(k => k.startsWith(P)).forEach(k => ls.removeItem(k)); } catch (e) { /* сховище недоступне */ }
  };

  return {
    get, set, clear,
    toggleFav: id => toggle('fav', id),
    markDone: (id, done) => toggle('done', id, done)
  };
})();
