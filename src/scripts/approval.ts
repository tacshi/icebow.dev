import type { examples } from "../lib/requests";

const root = document.querySelector<HTMLElement>("[data-approval]");
const part = (name: string) => root?.querySelector<HTMLElement>(`[data-${name}]`) ?? undefined;
const [status, kicker, counter, why, command, answers, next] = [
  "status", "kicker", "counter", "why", "command", "answers", "next",
].map(part);
const always = root?.querySelector<HTMLElement>('[data-answer="always"]');

if (root && status && why && command && answers && next && always) {
  const requests: ReturnType<typeof examples> = JSON.parse(root.dataset.approval!);
  const needs = status.textContent;
  const paused = kicker?.textContent ?? "";
  let at = 0;
  const now = () => requests[at % requests.length] ?? requests[0];

  const show = () => {
    const index = at % requests.length;
    const request = now();
    root.dataset.state = "asks";
    status.textContent = needs;
    if (kicker) kicker.textContent = paused;
    if (counter) counter.textContent = `${index + 1} / ${requests.length}`;
    why.textContent = request.why;
    command.textContent = request.command;
    always.hidden = !request.always;
    answers.hidden = false;
    next.hidden = true;
  };

  answers.addEventListener("click", ({ target }) => {
    const given = (target as HTMLElement).closest<HTMLElement>("[data-answer]")?.dataset.answer;
    if (!given) return;
    root.dataset.state = "works";
    const outcome = given === "deny" ? now().denied : now().allowed;
    status.textContent = given === "deny" ? root.dataset.skipped! : root.dataset.working!;
    if (kicker) kicker.textContent = outcome;
    answers.hidden = true;
    next.hidden = false;
    next.querySelector("button")?.focus();
  });

  next.addEventListener("click", () => {
    at += 1;
    show();
    answers.querySelector<HTMLElement>("button")?.focus();
  });
}
