(() => {
  const $ = id => document.getElementById(id);

  const service = $("pcService");
  if (!service) return;

  let active = false;
  let gas = false;

  const gasButton = $("svcGas");
  const exitButton = $("svcExit");

  gasButton.addEventListener("pointerdown", () => {
    gas = true;
  });

  ["pointerup", "pointerleave", "pointercancel"].forEach(type => {
    gasButton.addEventListener(type, () => {
      gas = false;
    });
  });

  exitButton.addEventListener("click", () => {
    gas = false;
    active = false;
    service.style.display = "none";

    if (typeof window.exitDyno === "function") {
      window.exitDyno();
    }
  });

  window.openPoliceService = () => {
    active = true;
    service.style.display = "flex";
  };

  window.updatePoliceService = (rpm, hp, torque) => {
    if (!active) return;

    $("svcRPM").textContent = Math.round(rpm);
    $("svcHP").textContent = Math.round(hp);
    $("svcMN").textContent = Number(torque).toFixed(1);
  };

  window.isPoliceServiceGas = () => gas;
})();
