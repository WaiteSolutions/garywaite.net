(() => {
  "use strict";
  const button = document.querySelector(".copy-email");
  const link = document.querySelector(".mailto a");
  const status = document.querySelector(".copy-status");
  if (!button || !link || !status) return;

  let reset;
  button.hidden = false;
  button.addEventListener("click", async () => {
    clearTimeout(reset);
    button.textContent = "copy";
    button.classList.remove("done");
    status.textContent = "";
    try {
      await navigator.clipboard.writeText(link.textContent.trim());
    } catch {
      // Keep the address usable if the browser blocks clipboard access.
      window.getSelection()?.selectAllChildren(link);
      status.classList.remove("sr-only");
      status.textContent = "Copy manually from the email link above.";
      return;
    }

    button.textContent = "copied ✓";
    button.classList.add("done");
    status.classList.add("sr-only");
    status.textContent = "Email address copied.";
    reset = setTimeout(() => {
      button.textContent = "copy";
      button.classList.remove("done");
      status.textContent = "";
    }, 2200);
  });
})();
