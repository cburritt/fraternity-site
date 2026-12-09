// lets css hide reveal items only when js can bring them back
document.documentElement.classList.add("js");

document.addEventListener("DOMContentLoaded", () => {
  // fade sections in as they scroll into view
  const revealItems = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });

    revealItems.forEach((item) => observer.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add("in-view"));
  }

  // hide the scroll hint once the user starts scrolling
  const scrollCue = document.querySelector(".scroll-cue");

  if (scrollCue) {
    const hideCue = () => {
      if (window.scrollY > 40) {
        scrollCue.classList.add("is-hidden");
        window.removeEventListener("scroll", hideCue);
      }
    };

    window.addEventListener("scroll", hideCue, { passive: true });
    hideCue();
  }

  const toggle = document.querySelector(".nav-toggle");
  const links = document.querySelector(".nav-links");

  if (toggle && links) {
    toggle.addEventListener("click", () => {
      links.classList.toggle("open");
    });
  }

  document.querySelectorAll("form[novalidate]").forEach((form) => {
    form.addEventListener("submit", (event) => {
      if (form.checkValidity()) return;

      event.preventDefault();

      form.classList.remove("was-validated");
      void form.offsetWidth;
      form.classList.add("was-validated");

      const firstInvalid = form.querySelector(":invalid");
      if (firstInvalid) firstInvalid.focus();
    });
  });
});
