/** Draws the links between the computers as they come into view. Without this they are simply there. */
const picture = document.querySelector<HTMLElement>("[data-arcs]");
if (picture && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
  picture.dataset.arcs = "waiting";
  new IntersectionObserver(([entry], seen) => {
    if (!entry?.isIntersecting) return;
    picture.dataset.arcs = "drawn";
    seen.disconnect();
  }, { threshold: 0.45 }).observe(picture);
}
