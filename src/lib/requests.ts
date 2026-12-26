import type { Messages } from "./i18n";

export interface Request { why: string; command: string; always: boolean; allowed: string; denied: string }

/** What an agent asks for here. Merges and deletions ask each time, so they offer no "Always allow". */
export function examples(t: Messages): [Request, ...Request[]] {
  return [
    {
      why: t.installWhy,
      command: "npm install --save-dev astronomy-engine", always: true,
      allowed: t.installAllowed, denied: t.installDenied,
    },
    {
      why: t.mergeWhy,
      command: "gh pr merge 48 --squash", always: false,
      allowed: t.mergeAllowed, denied: t.mergeDenied,
    },
    {
      why: t.deleteWhy,
      command: "rm -r backups/2025", always: false,
      allowed: t.deleteAllowed, denied: t.deleteDenied,
    },
  ];
}
