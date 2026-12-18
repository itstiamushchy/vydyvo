/* Реєстр і динамічне завантаження. Працює через file:// (без fetch). */
window.VYDYVO = (() => {
  const LIMIT = 20;
  const cards = new Map(), catalogs = {}, flying = {}, missing = new Set();
  let subjectList = [];

  function script(src) {
    return new Promise((resolve, reject) => {
      const s = document.createElement('script');
      s.src = src;
      s.onload = () => { s.remove(); resolve(); };
      s.onerror = () => { s.remove(); reject(new Error('Файл не знайдено: ' + src)); };
      document.head.appendChild(s);
    });
  }

  const cardPath = id => {
    const m = /^([a-z]{2})-(\d{2})-\d{3}$/.exec(id);
    return m ? `cards/${m[1]}/${m[1]}-${m[2]}/${id}.js` : null;
  };

  const once = (key, src) => flying[key] || (flying[key] = script(src).finally(() => { delete flying[key]; }));
  const version = id => { const e = (catalogs[id.slice(0, 2)] || []).find(c => c.id === id); return e && e.v ? e.v : 0; };
  const cardUrl = id => { const p = cardPath(id); return p && (version(id) ? `${p}?v=${version(id)}` : p); };

  const loader = {
    path: cardPath,
    url: cardUrl,
    async loadCatalog(code) {
      if (!catalogs[code] && !missing.has(code)) {
        try { await once('c:' + code, `catalog/${code}.js`); } catch (e) { missing.add(code); return []; }
      }
      return catalogs[code] || [];
    },
    async loadCard(id) {
      if (!cardPath(id)) throw new Error('Невірний ідентифікатор: ' + id);
      if (!cards.has(id)) {
        await loader.loadCatalog(id.slice(0, 2));
        await once('k:' + id, cardUrl(id));
        if (!cards.has(id)) throw new Error('Картка не зареєструвалась: ' + id);
      }
      const card = cards.get(id);
      cards.delete(id); cards.set(id, card);   // найсвіжіша в кінці
      while (cards.size > LIMIT) cards.delete(cards.keys().next().value);
      return card;
    },
    unload(id) { cards.delete(id); }
  };

  return {
    loader,
    card: c => cards.set(c.id, c),
    catalog: (code, list) => { catalogs[code] = list; },
    subjects: list => { if (list) subjectList = list; return subjectList; }
  };
})();
