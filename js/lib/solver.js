/* Чисельне інтегрування. rk4(state, f, dt): state — масив чисел, f(state) → масив похідних. */
VYDYVO.lib.solver = {
  rk4(state, f, dt) {
    const add = (a, b, k) => a.map((v, i) => v + b[i] * k);
    const k1 = f(state);
    const k2 = f(add(state, k1, dt / 2));
    const k3 = f(add(state, k2, dt / 2));
    const k4 = f(add(state, k3, dt));
    return state.map((v, i) => v + dt / 6 * (k1[i] + 2 * k2[i] + 2 * k3[i] + k4[i]));
  }
};
