/** What a `.tab-scroller` needs from script: its chosen tab in view, and its fades where CSS cannot draw them. */

/** Scrolls the row, never the page, until the tab is in view. */
export const revealTab = (tab: HTMLElement) => {
  tab.scrollIntoView({
    block: "nearest",
    inline: "nearest",
    ...({ container: "nearest" } as ScrollIntoViewOptions),
  });
};

/** Marks the edges with more tabs beyond them, for browsers without scroll-driven animations and for reduced motion. */
export const fadeEdges = (tablist: HTMLElement) => {
  const first = tablist.firstElementChild;
  const last = tablist.lastElementChild;
  if (!first || !last || first === last) return;

  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
  let observer: IntersectionObserver | undefined;
  const sync = () => {
    const needed = !CSS.supports("animation-timeline", "scroll()") || reducedMotion.matches;
    if (needed && !observer) {
      observer = new IntersectionObserver(
        (entries) => {
          for (const { target, intersectionRatio } of entries) {
            tablist.classList.toggle(target === first ? "more-start" : "more-end", intersectionRatio < 1);
          }
        },
        { root: tablist, threshold: 1, rootMargin: "1px" },
      );
      observer.observe(first);
      observer.observe(last);
    } else if (!needed && observer) {
      observer.disconnect();
      observer = undefined;
      tablist.classList.remove("more-start", "more-end");
    }
  };
  sync();
  reducedMotion.addEventListener("change", sync);
};
