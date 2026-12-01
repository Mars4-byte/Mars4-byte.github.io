// Cybersecurity-style portfolio entrance
(() => {
  const bootScreen = document.getElementById("boot-screen");
  if (!bootScreen) return;

  const skipIntro = document.getElementById("skip-intro");
  const progressNumber = document.getElementById("boot-progress-number");
  const progressText = document.getElementById("boot-progress-text");
  const progressBar = document.getElementById("boot-progress-bar");

  let progressTimer = null;
  let finishTimer = null;
  let removeTimer = null;
  let finished = false;

  function closeIntro() {
    if (finished) return;
    finished = true;

    if (progressTimer) window.clearInterval(progressTimer);
    if (finishTimer) window.clearTimeout(finishTimer);

    bootScreen.classList.add("is-leaving");
    document.body.classList.remove("intro-lock");

    removeTimer = window.setTimeout(() => {
      if (bootScreen.parentNode) bootScreen.parentNode.removeChild(bootScreen);
    }, 750);
  }

  function completeBoot() {
    if (finished) return;
    if (progressNumber) progressNumber.textContent = "100%";
    if (progressText) progressText.textContent = "SYSTEM READY";
    if (progressBar) progressBar.style.width = "100%";
    bootScreen.classList.add("is-success");
    finishTimer = window.setTimeout(closeIntro, 2200);
  }

  // Keep the intro visible even when the operating system requests reduced motion.
  // In that case, complete the sequence quickly without relying on CSS animations.
  const reduceMotion = window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  document.body.classList.add("intro-lock");

  if (skipIntro) {
    skipIntro.addEventListener("click", closeIntro, { once: true });
  }

  if (reduceMotion) {
    bootScreen.classList.add("is-running");
    completeBoot();
  } else {
    bootScreen.classList.add("is-running");
    const duration = 5200;
    const startedAt = Date.now();

    progressTimer = window.setInterval(() => {
      const percent = Math.min(100, Math.floor(((Date.now() - startedAt) / duration) * 100));
      if (progressNumber) progressNumber.textContent = `${percent}%`;
      if (progressBar) progressBar.style.width = `${percent}%`;

      if (percent >= 100) {
        window.clearInterval(progressTimer);
        progressTimer = null;
      }
    }, 40);

    finishTimer = window.setTimeout(completeBoot, duration);
  }
})();

// Mobile navigation
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("active");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  // Close the mobile menu after a navigation link is selected.
  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("active");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}

// Automatically update the copyright year.
const yearElement = document.getElementById("year");
if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}
