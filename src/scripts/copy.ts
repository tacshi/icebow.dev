/**
 * Accessible copy button using Invoker Commands (`command="--copy"` + `commandfor`)
 * with a clean click fallback and synchronous textarea/execCommand fallback.
 */
export {};

const timers = new WeakMap<HTMLElement, number>();
const rafIds = new WeakMap<HTMLElement, number>();
let lastMessage = "";

function report(button: HTMLElement, ok: boolean) {
  const tip = button.nextElementSibling as HTMLElement | null;
  const prevTimer = timers.get(button);
  if (prevTimer !== undefined) clearTimeout(prevTimer);
  const prevFrame = rafIds.get(button);
  if (prevFrame !== undefined) cancelAnimationFrame(prevFrame);

  button.removeAttribute("data-copied");
  button.removeAttribute("data-failed");

  let message = ok
    ? (button.dataset.copiedLabel ?? "Copied")
    : (button.dataset.failedLabel ?? "Copy failed");
  if (message === lastMessage) message += "\u00A0";
  lastMessage = message;

  if (tip) tip.textContent = "";
  void button.offsetWidth;
  button.setAttribute(ok ? "data-copied" : "data-failed", "");

  const rafId = requestAnimationFrame(() => {
    rafIds.delete(button);
    if (tip) tip.textContent = message;
  });
  rafIds.set(button, rafId);

  timers.set(
    button,
    window.setTimeout(() => {
      timers.delete(button);
      button.removeAttribute("data-copied");
      button.removeAttribute("data-failed");
      if (tip) tip.textContent = "";
    }, 2200),
  );
}

interface LegacyClipboardDoc {
  execCommand?: (commandId: string) => boolean;
}

function legacyCopy(text: string): boolean {
  const previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
  const field = document.createElement("textarea");
  field.value = text;
  field.setAttribute("readonly", "");
  field.style.cssText = "position:fixed;inset-block-start:0;opacity:0;pointer-events:none";
  document.body.append(field);
  field.select();
  try {
    return (document as unknown as LegacyClipboardDoc).execCommand?.("copy") ?? false;
  } catch {
    return false;
  } finally {
    field.remove();
    previousFocus?.focus({ preventScroll: true });
  }
}

async function copyTarget(button: HTMLElement, target: HTMLElement) {
  const text = target instanceof HTMLInputElement || target instanceof HTMLTextAreaElement
    ? target.value
    : (target.textContent ?? "").trim();
  if (!text) return;
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
    } else if (!legacyCopy(text)) {
      throw new Error("Copy failed");
    }
    report(button, true);
  } catch {
    report(button, legacyCopy(text));
  }
}

interface CommandEventLike extends Event {
  command?: string;
  source?: HTMLElement | null;
}

if ("commandForElement" in HTMLButtonElement.prototype) {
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
