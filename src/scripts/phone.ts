/** Interactive controls for the "From your phone" showcase: tabs, simulator toggles, Face ID, and push approvals. */
import { fadeEdges, revealTab } from "./tab-scroller";

const root = document.querySelector<HTMLElement>("[data-phone-demo]");

if (root) {
  const tabs = Array.from(root.querySelectorAll<HTMLButtonElement>("[data-ptab]"));
  const panels = Array.from(root.querySelectorAll<HTMLElement>("[data-ppanel]"));

  const selectTab = (next: HTMLButtonElement, focus = false) => {
    const id = next.dataset.ptab;
    if (!id) return;
    root.dataset.mode = id;
    for (const tab of tabs) {
      const active = tab === next;
      tab.setAttribute("aria-selected", String(active));
      tab.tabIndex = active ? 0 : -1;
    }
    for (const panel of panels) {
      panel.hidden = panel.dataset.ppanel !== id;
    }
    revealTab(next);
    if (focus) next.focus();
  };

  const tablist = root.querySelector<HTMLElement>("[role='tablist']");
  if (tablist) fadeEdges(tablist);

  for (const tab of tabs) {
    tab.addEventListener("click", () => selectTab(tab));
    tab.addEventListener("keydown", (event) => {
      const index = tabs.indexOf(tab);
      if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
        event.preventDefault();
        const delta = event.key === "ArrowRight" ? 1 : -1;
        const target = tabs[(index + delta + tabs.length) % tabs.length];
        if (target) selectTab(target, true);
      } else if (event.key === "Home") {
        event.preventDefault();
        if (tabs[0]) selectTab(tabs[0], true);
      } else if (event.key === "End") {
        event.preventDefault();
        const last = tabs[tabs.length - 1];
        if (last) selectTab(last, true);
      }
    });
  }

  const simPanel = root.querySelector<HTMLElement>('[data-ppanel="sim"]');
  for (const btn of root.querySelectorAll<HTMLButtonElement>("[data-sim-action]")) {
    btn.addEventListener("click", () => {
      if (!simPanel) return;
      const action = btn.dataset.simAction;
      const pressed = btn.getAttribute("aria-pressed") === "true";
      const nextState = !pressed;
      btn.setAttribute("aria-pressed", String(nextState));
      if (action === "theme") simPanel.dataset.simDark = String(nextState);
      if (action === "rotate") simPanel.dataset.simRot = String(nextState);
    });
  }

  const tccBox = root.querySelector<HTMLElement>("[data-tcc-state]");
  const tccBtn = root.querySelector<HTMLButtonElement>("[data-tcc-allow]");
  const tccStatus = root.querySelector<HTMLElement>("[data-tcc-status]");
  if (tccBtn && tccStatus) {
    tccBtn.addEventListener("click", () => {
      const approved = tccBtn.getAttribute("aria-pressed") === "true";
      const next = !approved;
      tccBtn.setAttribute("aria-pressed", String(next));
      if (tccBox) tccBox.dataset.tccState = next ? "approved" : "prompt";
      tccStatus.textContent = next ? (tccBtn.dataset.doneText ?? "") : "";
    });
  }

  const unlockState = root.querySelector<HTMLElement>("[data-unlock-state]");
  const unlockBtn = root.querySelector<HTMLButtonElement>("[data-unlock-trigger]");
  const unlockLabel = root.querySelector<HTMLElement>("[data-unlock-label]");
  if (unlockBtn && unlockLabel) {
    unlockBtn.addEventListener("click", () => {
      const unlocked = unlockBtn.getAttribute("aria-pressed") === "true";
      const nextState = !unlocked;
      unlockBtn.setAttribute("aria-pressed", String(nextState));
      if (unlockState) unlockState.dataset.unlockState = nextState ? "unlocked" : "locked";
      unlockLabel.textContent = nextState
        ? (unlockLabel.dataset.unlockedText ?? "")
        : (unlockLabel.dataset.lockedText ?? "");
    });
  }

  const pushBtns = Array.from(root.querySelectorAll<HTMLButtonElement>("[data-push-action]"));
  const pushStatus = root.querySelector<HTMLElement>("[data-push-status]");
  if (pushBtns.length > 0 && pushStatus) {
    for (const btn of pushBtns) {
      btn.addEventListener("click", () => {
        const wasPressed = btn.getAttribute("aria-pressed") === "true";
        for (const other of pushBtns) other.setAttribute("aria-pressed", "false");
        if (wasPressed) {
          pushStatus.textContent = "";
          return;
        }
        btn.setAttribute("aria-pressed", "true");
        pushStatus.textContent =
          btn.dataset.pushAction === "allow"
            ? (pushStatus.dataset.allowedText ?? "")
            : (pushStatus.dataset.deniedText ?? "");
      });
    }
  }
}
