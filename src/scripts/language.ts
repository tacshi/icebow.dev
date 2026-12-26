const picker = document.querySelector<HTMLDetailsElement>("[data-language]");

if (picker) {
  const key = "icebow.language";
  const links = Array.from(picker.querySelectorAll<HTMLAnchorElement>("a[hreflang]"));
  const find = (code: string | null) => links.find(link => link.hreflang === code);

  // Explicit language URLs always win, even when someone shares a link.
  if (location.pathname === "/") {
    let preferred: HTMLAnchorElement | undefined;
    try {
      preferred = find(localStorage.getItem(key));
    } catch { /* Storage may be disabled. */ }
    const saved = preferred;
    for (const tag of navigator.languages) {
      if (preferred) break;
      const locale = new Intl.Locale(tag);
      preferred = find(locale.language === "zh" ? `zh-${locale.maximize().script}` : locale.language);
    }
    if (preferred && (saved || preferred.hreflang !== "en")) {
      location.replace(preferred.pathname + location.search + location.hash);
    }
  }

  picker.addEventListener("click", event => {
    const link = (event.target as Element).closest("a");
    if (!link || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    try {
      if (link.hreflang) localStorage.setItem(key, link.hreflang);
      else localStorage.removeItem(key);
    } catch { /* Links work without storage. */ }
    picker.open = false;
  });
  document.addEventListener("click", event => {
    if (!picker.contains(event.target as Node)) picker.open = false;
  });
  picker.addEventListener("keydown", event => {
    if (event.key === "Escape") {
      picker.open = false;
      picker.querySelector("summary")?.focus();
    }
  });
}
