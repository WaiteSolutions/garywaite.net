// The disclosure works without JavaScript. Only update Dallas time while open.
(() => {
  "use strict";
  const panel = document.querySelector("details.whois");
  if (!panel) return;

  panel.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && panel.open) {
      panel.open = false;
      panel.querySelector("summary").focus();
    }
  });

  const clock = panel.querySelector(".local-time");
  const dallas = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/Chicago",
    hourCycle: "h23",
    hour: "2-digit",
    minute: "2-digit",
    timeZoneName: "short"
  });

  let timer;
  function refresh() {
    clearTimeout(timer);
    if (!panel.open || document.hidden) return;
    const now = new Date();
    clock.textContent = " · " + dallas.format(now);
    timer = setTimeout(refresh, 60000 - now.getTime() % 60000);
  }

  panel.addEventListener("toggle", refresh);
  document.addEventListener("visibilitychange", refresh);
  refresh();
})();
