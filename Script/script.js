(function () {
  const daysMonFirst = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

  const scheduleMonFirst = {
    0: { open: [8, 30], close: [17, 30] }, // Mon
    1: { open: [8, 30], close: [17, 30] },
    2: { open: [8, 30], close: [17, 30] },
    3: { open: [8, 30], close: [17, 30] },
    4: { open: [8, 30], close: [17, 30] },
    5: { open: [8, 30], close: [14, 0] }, // Sat
    6: null                                  // Sun closed
  };

  function fmtTime(h, m) {
    const period = h >= 12 ? "PM" : "AM";
    const hh = ((h + 11) % 12) + 1;
    const mm = String(m).padStart(2, "0");
    return `${hh}:${mm} ${period}`;
  }

  function updateOpenStatus() {
    const now = new Date();
    // Adjust native 0=Sun..6=Sat to 0=Mon..6=Sun
    const nativeDay = now.getDay();              // 0..6 (Sun..Sat)
    const day = (nativeDay + 6) % 7;             // 0..6 (Mon..Sun)
    const hour = now.getHours();
    const minute = now.getMinutes();

    const headerStatusEl = document.getElementById("header-status");
    const footerStatusEl = document.getElementById("open-status");

    // ----- Update footer table (names + highlight today) -----
    const table = document.getElementById("hours-table");
    if (table) {
      const rows = table.getElementsByTagName("tr");
      // reset names and classes
      Array.from(rows).forEach((row, i) => {
        row.classList.remove("today");
        if (row.cells && row.cells[0]) row.cells[0].textContent = daysMonFirst[i];
      });

      // highlight today + rename to "Today"
      const todayRow = rows[day];
      if (todayRow) {
        todayRow.classList.add("today");
        if (todayRow.cells && todayRow.cells[0]) {
          todayRow.cells[0].textContent = "Today";
        }
      }
    }

    // ----- Compute open/closed status -----
    const today = scheduleMonFirst[day];
    let isOpen = false;
    let closeText = "";

    if (today) {
      const openMin = today.open[0] * 60 + today.open[1];
      const closeMin = today.close[0] * 60 + today.close[1];
      const nowMin = hour * 60 + minute;
      isOpen = nowMin >= openMin && nowMin < closeMin;
      closeText = fmtTime(today.close[0], today.close[1]);
    }

    const footerText = isOpen ? `🟢 Open until ${closeText}` : "🔴 Closed";
    const headerText = isOpen ? `Open until ${closeText}` : "Closed";

    if (footerStatusEl) {
      footerStatusEl.innerHTML = footerText;
      footerStatusEl.className = isOpen ? "open" : "closed";
    }
    if (headerStatusEl) {
      headerStatusEl.textContent = headerText;
      headerStatusEl.className = `header-status-text ${isOpen ? "open" : "closed"}`;
    }
  }

  updateOpenStatus();
  setInterval(updateOpenStatus, 60_000);
})();
