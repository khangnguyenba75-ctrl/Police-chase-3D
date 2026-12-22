(() => {
  window.addEventListener("error", event => {
    console.error("Game error:", event.message);
  });

  window.addEventListener("unhandledrejection", event => {
    console.error("Game promise error:", event.reason);
  });

  window.addEventListener("keydown", event => {
    if (event.key === "Escape") {
      const stop = document.getElementById("gbtn");
      if (stop) stop.click();
    }
  });
})();
