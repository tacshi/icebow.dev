/**
 * Accessible copy button using Invoker Commands (`command="--copy"` + `commandfor`)
 * with a clean click fallback for browsers without CommandEvent.
 */
const timers = new WeakMap<HTMLElement, number>();
let lastMessage = "";

function report(button: HTMLElement, ok: boolean) {
  const tip = button.nextElementSibling as HTMLElement | null;
  const prev = timers.get(button);
  if (prev) clearTimeout(prev);

  button.removeAttribute("data-copied");
  button.removeAttribute("data-failed");

  let message = ok ? (button.dataset.copiedLabel ?? "Copied") : (button.dataset.failedLabel ?? "Copy failed");
  if (message === lastMessage) message += "\u00A0";
  lastMessage = message;

  if (tip) tip.textContent = "";
  void button.offsetWidth;
  button.setAttribute(ok ? "data-copied" : "data-failed", "");

  requestAnimationFrame(() => {
    if (tip) tip.textContent = message;
  });

  timers.set(
    button,
    window.setTimeout(() => {
      button.removeAttribute("data-copied");
      button.removeAttribute("data-failed");
      if (tip) tip.textContent = "";
    }, 2200),
  );
}

async function copyTarget(button: HTMLElement, target: HTMLElement) {
  const text = target instanceof HTMLInputElement || target instanceof HTMLTextAreaElement
    ? target.value
    : target.innerText.trim();
  if (!text) return;
  try {
    await navigator.clipboard.writeText(text);
    report(button, true);
  } catch {
    report(button, false);
  }
}

interface CommandEventLike extends Event {
  command?: string;
  source?: HTMLElement | null;
}

if ("CommandEvent" in window) {
  document.addEventListener(
    "command",
    (event) => {
      const cmd = event as CommandEventLike;
      if (cmd.command === "--copy" && cmd.source && event.target instanceof HTMLElement) {
        void copyTarget(cmd.source, event.target);
      }
    },
    true,
  );
} else {
  document.addEventListener("click", (event) => {
    if (event.defaultPrevented || !(event.target instanceof Element)) return;
    const button = event.target.closest<HTMLElement>('button[command="--copy"]');
    if (!button) return;
    const targetId = button.getAttribute("commandfor");
    const target = targetId ? document.getElementById(targetId) : null;
    if (target) void copyTarget(button, target);
  });
}
