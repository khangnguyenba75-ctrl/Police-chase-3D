(() => {
  const panel = () => document.getElementById("pcNetworkError");
  let shown = false;
  let failures = 0;

  function showNetworkError() {
    const p = panel();
    if (!p) return;
    shown = true;
    p.style.display = "flex";
  }

  async function checkNetwork() {
    if (!navigator.onLine) {
      showNetworkError();
      return;
    }

    try {
      await fetch(
        "https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js",
        { mode: "no-cors", cache: "no-store" }
      );
      failures = 0;
    } catch (error) {
      failures++;
      if (failures >= 2) showNetworkError();
    }
  }

  window.addEventListener("offline", showNetworkError);

  window.addEventListener("online", () => {
    if (!shown) checkNetwork();
  });

  window.addEventListener("error", event => {
    const target = event.target;

    if (
      target &&
      target.tagName === "SCRIPT" &&
      target.src.includes("three.min.js")
    ) {
      showNetworkError();
    }
  }, true);

  document.addEventListener("DOMContentLoaded", () => {
    const restart = document.getElementById("pcNetworkRestart");

    if (restart) {
      restart.addEventListener("click", () => {
        location.reload();
      });
    }

    if (!navigator.onLine) {
      showNetworkError();
    } else {
      setTimeout(checkNetwork, 1800);
    }

    setInterval(() => {
      if (!shown) checkNetwork();
    }, 12000);
  });
})();
