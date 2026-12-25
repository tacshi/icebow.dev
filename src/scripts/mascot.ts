/** The agent's eyes follow the pointer, a little, as they glance at the work in the icon. */
const still = matchMedia("(prefers-reduced-motion: reduce)");
const eyes = document.querySelector<SVGGElement>(".hero .eyes");
const agent = eyes?.closest("svg");

if (eyes && agent && matchMedia("(pointer: fine)").matches) {
  let asked = 0;
  addEventListener("pointermove", ({ clientX, clientY }) => {
    if (asked || still.matches) return;
    asked = requestAnimationFrame(() => {
      asked = 0;
      const box = agent.getBoundingClientRect();
      if (box.bottom < 0) return;
      const x = clientX - (box.left + box.width / 2);
      const y = clientY - (box.top + box.height * 0.66);
      const far = Math.hypot(x, y) || 1;
      const reach = Math.min(1, far / 420);
      eyes.style.transform = `translate(${(x / far) * reach * 34 - 12}px, ${(y / far) * reach * 26}px)`;
    });
  }, { passive: true });
}
