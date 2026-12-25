import { requests } from "../lib/requests";

const root = document.querySelector<HTMLElement>("[data-approval]");
const part = (name: string) => root?.querySelector<HTMLElement>(`[data-${name}]`) ?? undefined;
const [status, why, command, answers, next] = ["status", "why", "command", "answers", "next"].map(part);
const always = root?.querySelector<HTMLElement>('[data-answer="always"]');

if (root && status && why && command && answers && next && always) {
  let at = 0;
  const now = () => requests[at % requests.length] ?? requests[0];

  const show = () => {
    const request = now();
    root.dataset.state = "asks";
    status.textContent = "The agent needs you";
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
    status.textContent = given === "deny" ? now().denied : now().allowed;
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
