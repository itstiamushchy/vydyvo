/* Цикл кадрів, пауза, швидкість, крок. Не знає фізики картки. */
VYDYVO.engine = (() => {
  let card = null, el = null, p = {}, t = 0, n = 0, speed = 1, raf = 0, last = 0;
  let playing = false, resume = false, listener = {};

  const emit = (name, ...args) => { if (listener[name]) { try { listener[name](...args); } catch (e) { console.error(e); } } };
  const fail = e => { pause(); console.error(e); card = null; emit('onError', e); };
  const safe = fn => { if (!card) return; try { return fn(card.anim); } catch (e) { fail(e); } };
  const draw = (dt = 0) => safe(a => {
    if (a.frame) a.frame(t, p, el, dt);
    else if (a.step) { const info = a.step(n, p, el) || {}; emit('onStep', n, info.total, info.caption); }
  });

  function tick(now) {
    if (!playing) return;
    const dt = Math.min((now - last) / 1000, 0.05) * speed;
    last = now;
    t += Math.max(dt, 0);
    draw(dt);
    if (playing) raf = requestAnimationFrame(tick);
  }
  function play() {
    if (!card || playing || !card.anim.frame) return;
    playing = true;
    last = performance.now();
    raf = requestAnimationFrame(tick);
    emit('onState', true);
  }
  function pause() {
    const was = playing;
    playing = false;
    cancelAnimationFrame(raf);
    if (was) emit('onState', false);
  }
  function reset() {
    t = 0; n = 0;
    safe(a => a.reset && a.reset(p, el));
    draw();
  }
  function teardown() {
    pause();
    safe(a => a.dispose && a.dispose(el));
    card = el = null;
  }
  function destroy() { teardown(); listener = {}; }
  function mount(next, svg) {
    teardown();
    card = next; p = {}; t = 0; n = 0; speed = 1;
    for (const q of next.params || []) p[q.key] = q.def;
    svg.textContent = '';
    svg.setAttribute('viewBox', `0 0 ${next.anim.view[0]} ${next.anim.view[1]}`);
    safe(a => { el = a.setup(svg, VYDYVO.lib); });
    draw();
  }
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) { resume = playing; pause(); }
    else if (resume) { resume = false; play(); }
  });

  return {
    mount, play, pause, reset, destroy,
    on: l => { listener = l || {}; },
    toggle: () => playing ? pause() : play(),
    setSpeed: k => { speed = k; },
    setParam(key, v) { if (!card) return; p[key] = v; reset(); },
    stepBy(d) {
      safe(a => {
        if (!a.step) return;
        const info = a.step(n, p, el) || {};
        n = Math.min(Math.max(n + d, 0), Math.max((info.total || 1) - 1, 0));
        draw();
      });
    }
  };
})();
