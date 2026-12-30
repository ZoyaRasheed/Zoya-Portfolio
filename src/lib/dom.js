export const $ = (q) => document.querySelector(q);
export const $$ = (q) => [...document.querySelectorAll(q)];
export const box = (e) => e.getBoundingClientRect();
export const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const smooth = (t) => t * t * (3 - 2 * t);
export const span = (v, a, b) => clamp((v - a) / (b - a || 1));
export const screens = (q) => -box($(q)).top / innerHeight;
export const through = (q) => {
  const b = box($(q));
  return clamp(-b.top / (b.height - innerHeight));
};
