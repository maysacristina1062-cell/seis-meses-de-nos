document.addEventListener("DOMContentLoaded", () => {
  const music = document.getElementById("finalMusic");

  // Desbloqueio do áudio no primeiro clique
  document.addEventListener(
    "click",
    () => {
      if (music) {
        music.volume = 0.3;
        music.play().catch(() => {});
      }
    },
    { once: true }
  );

  // Libera animações após pequeno delay
  setTimeout(() => {
    document.body.classList.remove("not-loaded");
  }, 1000);
});
