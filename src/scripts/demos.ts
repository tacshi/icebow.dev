/** Controls Pause/Play for looping live-app WebP demos and defaults to paused under prefers-reduced-motion. */
const reduced = matchMedia("(prefers-reduced-motion: reduce)");

for (const player of document.querySelectorAll<HTMLElement>("[data-demo-player]")) {
  const sourceDark = player.querySelector<HTMLSourceElement>("[data-demo-source-dark]");
  const img = player.querySelector<HTMLImageElement>("[data-demo-img]");
  const btn = player.querySelector<HTMLButtonElement>("[data-demo-toggle]");
  const label = player.querySelector<HTMLElement>("[data-demo-toggle-text]");
  if (!sourceDark || !img || !btn || !label) continue;

  const animLight = player.dataset.light ?? "";
  const animDark = player.dataset.dark ?? "";
  const posterLight = player.dataset.posterLight ?? animLight;
  const posterDark = player.dataset.posterDark ?? animDark;
  const pauseText = player.dataset.pauseLabel ?? "Pause";
  const playText = player.dataset.playLabel ?? "Play";

  let paused = reduced.matches;

  const sync = () => {
    player.dataset.paused = String(paused);
    sourceDark.srcset = paused ? posterDark : animDark;
    img.src = paused ? posterLight : animLight;
    label.textContent = paused ? playText : pauseText;
  };

  sync();

  btn.addEventListener("click", () => {
    paused = !paused;
    sync();
  });

  reduced.addEventListener("change", (event) => {
    paused = event.matches;
    sync();
  });
}
