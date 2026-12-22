(() => {
  const $ = id => document.getElementById(id);
  const KEY = "pc3d_game_data";
  const BACKUP = "pc3d_game_backups";

  const read = () => {
    try {
      return JSON.parse(localStorage.getItem(KEY)) || {
        money: 0,
        user: "Người chơi",
        round: 1,
        carLv: 0
      };
    } catch {
      return { money: 0, user: "Người chơi", round: 1, carLv: 0 };
    }
  };

  const save = data => {
    localStorage.setItem(KEY, JSON.stringify(data));
  };

  const backups = () => {
    try {
      return JSON.parse(localStorage.getItem(BACKUP)) || [];
    } catch {
      return [];
    }
  };

  function refresh() {
    const d = read();

    $("pcDataMoney").textContent = d.money + "$";
    $("pcDataUser").textContent = d.user;
    $("pcDataRound").textContent = d.round;
    $("pcDataCarLv").textContent = d.carLv;
    $("pcDataCloud").textContent = "Lưu trên thiết bị";
  }

  function open(id) {
    ["pcDataHub", "pcResetHub", "pcChooseHub"]
      .forEach(x => $(x).style.display = "none");

    $(id).style.display = "flex";
  }

  $("pcUserDataBtn").onclick = () => {
    refresh();
    open("pcDataHub");
  };

  $("pcDataBack").onclick = () => {
    $("pcDataHub").style.display = "none";
  };

  $("pcResetOpen").onclick = () => open("pcResetHub");

  $("pcResetNo").onclick = () => open("pcDataHub");
  $("pcResetThanks").onclick = () => open("pcDataHub");

  function reset(keepBackup) {
    const old = read();

    if (keepBackup) {
      const list = backups();
      list.unshift({
        id: Date.now(),
        date: new Date().toLocaleString(),
        data: old
      });

      localStorage.setItem(BACKUP, JSON.stringify(list.slice(0, 30)));
    }

    save({
      money: 0,
      user: "Người chơi",
      round: 1,
      carLv: 0
    });

    location.reload();
  }

  $("pcResetBackupWipe").onclick = () => reset(true);
  $("pcResetWipe").onclick = () => reset(false);
  $("pcResetBackupKeep").onclick = () => reset(true);

  $("pcChooseOpen").onclick = () => {
    const list = backups();
    const box = $("pcBackupList");

    box.innerHTML = "";

    list.forEach(item => {
      const button = document.createElement("button");
      button.className = "b pcDataBtn";
      button.textContent = "📁 " + item.date;

      button.onclick = () => {
        if (!confirm("Khôi phục dữ liệu này?")) return;

        save(item.data);
        location.reload();
      };

      box.appendChild(button);
    });

    if (!list.length) {
      box.textContent = "Chưa có bản sao lưu.";
    }

    open("pcChooseHub");
  };

  $("pcChooseBack").onclick = () => open("pcDataHub");

  window.PoliceData = {
    read,
    save,
    refresh
  };

  refresh();
})();
