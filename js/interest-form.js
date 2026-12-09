// sends the rush interest form to the google form without leaving the page
document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector(".interest-form");
  if (!form) return;

  const panel = form.closest(".form-panel");
  const thanks = panel.querySelector(".form-thanks");
  const status = form.querySelector(".form-status");
  const button = form.querySelector('button[type="submit"]');

  // google never sends a readable reply, so once the answers are handed off we're done
  const sendAnswers = (data) => {
    if (navigator.sendBeacon && navigator.sendBeacon(form.action, data)) {
      return Promise.resolve();
    }

    // older browsers, wait at most 3 seconds since the reply can hang even when it worked
    const request = fetch(form.action, { method: "POST", mode: "no-cors", body: data });
    const timeout = new Promise((resolve) => setTimeout(resolve, 3000));
    return Promise.race([request, timeout]);
  };

  const showThanks = () => {
    form.reset();
    button.disabled = false;
    button.textContent = "Submit Interest";
    form.hidden = true;
    thanks.hidden = false;
    panel.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  form.addEventListener("submit", async (event) => {
    // main.js shows the errors when something is missing
    if (!form.checkValidity()) return;

    event.preventDefault();
    button.disabled = true;
    button.textContent = "Sending...";
    status.textContent = "";
    status.classList.remove("is-error");

    try {
      await sendAnswers(new URLSearchParams(new FormData(form)));
      showThanks();
    } catch (error) {
      status.textContent = "Something went wrong sending the form. Check your connection and try again.";
      status.classList.add("is-error");
      button.disabled = false;
      button.textContent = "Submit Interest";
    }
  });
});
