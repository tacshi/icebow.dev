/** Marks the page with the reader's system, so that their own download stands first. */
const says = navigator.userAgent;
const touch = navigator.maxTouchPoints > 1;
const system = /Android|iPhone|iPad/.test(says) || (/Macintosh/.test(says) && touch)
  ? "phone"
  : /Windows/.test(says) ? "windows" : /Macintosh/.test(says) ? "mac" : undefined;
if (system) document.documentElement.dataset.system = system;
