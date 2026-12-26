/** Switches between live workspace screenshots in the hero showcase with pre-decoded bitmaps and zero blanking. */
const showcase = document.querySelector<HTMLElement>("[data-showcase]");
if (showcase) {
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

    // Update tab pill state immediately for instant tactile feedback.
    for (const tab of tabs) {
      const selected = tab === next;
      tab.setAttribute("aria-selected", String(selected));
      tab.tabIndex = selected ? 0 : -1;
    }
    if (focus) next.focus();

    if (img && !img.complete) {
      // Keep the already-painted panel visible underneath until the incoming image finishes decoding,
      // so fast clicks on slow networks never flash an empty frame.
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
      }
    });
  }
}
