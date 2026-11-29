/**
 * Litery imienia i nazwiska grubieją i zwężają się (osie wght/wdth fontu
 * zmiennego) im bliżej jest kursor. Przy wejściu na stronę efekt raz
 * przechodzi przez napis. Przy prefers-reduced-motion napis jest statyczny.
 */
export function initNameEffect() {
  const name = document.getElementById("name");
  const hero = name?.closest<HTMLElement>(".hero");
  if (!name || !hero) return;

  const chars = [...name.querySelectorAll<HTMLElement>(".ch")];

  if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
    chars.forEach((c) => c.style.setProperty("--w", "640"));
    return;
  }

  let centers: [number, number][] = [];
  const measure = () => {
    centers = chars.map((c) => {
      const r = c.getBoundingClientRect();
      return [r.left + r.width / 2, r.top + r.height / 2 + scrollY];
    });
  };

  const apply = (x: number, y: number) => {
    const radius = Math.max(innerWidth * 0.22, 180);
    chars.forEach((c, i) => {
      const [cx, cy] = centers[i];
      const k = Math.max(0, 1 - Math.hypot(x - cx, y + scrollY - cy) / radius);
      const e = k * k * (3 - 2 * k); // smoothstep
      c.style.setProperty("--w", String(Math.round(300 + e * 500)));
      c.style.setProperty("--wd", String(Math.round(100 - e * 22)));
      c.style.setProperty("--c", e > 0.75 ? "var(--accent)" : "var(--ink)");
    });
  };

  const reset = () =>
    chars.forEach((c) => {
      c.style.removeProperty("--w");
      c.style.removeProperty("--wd");
      c.style.removeProperty("--c");
    });

  const sweep = () => {
    measure();
    const r = name.getBoundingClientRect();
    const t0 = performance.now();
    const dur = 1400;
    const step = (now: number) => {
      const p = Math.min(1, (now - t0) / dur);
      apply(r.left - 100 + p * (r.width + 200), r.top + r.height / 2);
      if (p < 1) requestAnimationFrame(step);
      else setTimeout(reset, 120);
    };
    requestAnimationFrame(step);
  };

  addEventListener("resize", measure);
  document.fonts.ready.then(() => setTimeout(sweep, 250));

  hero.addEventListener("pointermove", (e) => {
    if (!centers.length) measure();
    apply(e.clientX, e.clientY);
  });
  hero.addEventListener("pointerleave", reset);
  hero.addEventListener("touchend", reset);
}
