export interface Request { why: string; command: string; always: boolean; allowed: string; denied: string }

/** What an agent asks for here. Merges and deletions ask each time, so they offer no "Always allow". */
export const requests: [Request, ...Request[]] = [
  {
    why: "Add a library of real moon phases, for tests only",
    command: "npm install --save-dev astronomy-engine", always: true,
    allowed: "Installing, and back to work", denied: "It will find a way without the library",
  },
  {
    why: "Merge the pull request into main",
    command: "gh pr merge 48 --squash", always: false,
    allowed: "Merging, and back to work", denied: "The pull request stays open",
  },
  {
    why: "Delete last year's backups",
    command: "rm -r backups/2025", always: false,
    allowed: "Deleting, and back to work", denied: "The backups stay where they are",
  },
];
