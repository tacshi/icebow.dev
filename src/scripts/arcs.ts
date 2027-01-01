/** Draws animated vector arcs as each showcase enters view. Static when reduced motion is preferred. */
if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
  for (const picture of document.querySelectorAll<HTMLElement>('[data-arcs="there"]')) {
    picture.dataset.arcs = "waiting";
    new IntersectionObserver(
      ([entry], seen) => {
        if (!entry?.isIntersecting) return;
        picture.dataset.arcs = "drawn";
        seen.disconnect();
      },
      { threshold: 0.35 },
    ).observe(picture);
  }
}
