/** Switches between live workspace views in the hero showcase with pre-decoded bitmaps, zero CLS, and full keyboard nav. */
const showcase = document.querySelector<HTMLElement>("[data-showcase]");
if (showcase) {
  const tablist = showcase.querySelector<HTMLElement>("[role='tablist']");
  const tabs = Array.from(showcase.querySelectorAll<HTMLButtonElement>("[role='tab']"));
  const panels = Array.from(showcase.querySelectorAll<HTMLElement>("[data-panel]"));
  const images = Array.from(showcase.querySelectorAll<HTMLImageElement>("img"));

  const predecode = () => {
    for (const img of images) {
      if (img.complete) {
        img.decode?.().catch(() => {});
      } else {
        img.addEventListener("load", () => img.decode?.().catch(() => {}), { once: true });
      }
    }
  };

  if (document.readyState === "complete") {
    predecode();
  } else {
    addEventListener("load", predecode, { once: true });
  }

  let token = 0;

  const scrollTabIntoView = (tab: HTMLButtonElement) => {
    tab.scrollIntoView({
      block: "nearest",
      inline: "nearest",
      ...({ container: "nearest" } as ScrollIntoViewOptions),
    });
  };

  const commit = (id: string, next: HTMLButtonElement, focus: boolean) => {
    showcase.dataset.active = id;
    for (const tab of tabs) {
      const selected = tab === next;
      tab.setAttribute("aria-selected", String(selected));
      tab.tabIndex = selected ? 0 : -1;
    }
    for (const panel of panels) {
      const active = panel.dataset.panel === id;
      panel.dataset.visible = String(active);
      panel.inert = !active;
      if (active) {
        panel.removeAttribute("aria-hidden");
      } else {
        panel.setAttribute("aria-hidden", "true");
      }
    }
    scrollTabIntoView(next);
    if (focus) next.focus();
  };

  const activate = (next: HTMLButtonElement, focus = false) => {
    const id = next.dataset.tab;
    if (!id || showcase.dataset.active === id) {
      if (focus) next.focus();
      return;
    }

    const currentToken = ++token;
    const targetPanel = panels.find((panel) => panel.dataset.panel === id);
    const img = targetPanel?.querySelector("img");

    for (const tab of tabs) {
      const selected = tab === next;
      tab.setAttribute("aria-selected", String(selected));
      tab.tabIndex = selected ? 0 : -1;
    }
    scrollTabIntoView(next);
    if (focus) next.focus();

    if (img && !img.complete) {
      img
        .decode()
        .catch(() => {})
        .finally(() => {
          if (currentToken === token) commit(id, next, false);
        });
      return;
    }

    commit(id, next, false);
  };

  for (const tab of tabs) {
    tab.addEventListener("pointerenter", predecode, { once: true, passive: true });
    tab.addEventListener("click", () => activate(tab));
    tab.addEventListener("keydown", (event) => {
      const index = tabs.indexOf(tab);
      if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
        event.preventDefault();
        const delta = event.key === "ArrowRight" ? 1 : -1;
        const target = tabs[(index + delta + tabs.length) % tabs.length];
        if (target) activate(target, true);
      } else if (event.key === "Home") {
        event.preventDefault();
        if (tabs[0]) activate(tabs[0], true);
      } else if (event.key === "End") {
        event.preventDefault();
        const last = tabs[tabs.length - 1];
        if (last) activate(last, true);
      }
    });
  }

  // Scroll-fade fallback for browsers without CSS scroll-driven animations.
  if (tablist && tabs.length > 1 && !CSS.supports("animation-timeline", "scroll()")) {
    const first = tabs[0]!;
    const last = tabs[tabs.length - 1]!;
    const fadeObserver = new IntersectionObserver(
      (entries) => {
        for (const { target, intersectionRatio } of entries) {
          tablist.classList.toggle(target === first ? "more-start" : "more-end", intersectionRatio < 1);
        }
      },
      { root: tablist, threshold: 1, rootMargin: "1px" },
    );
    fadeObserver.observe(first);
    fadeObserver.observe(last);
  }
}
