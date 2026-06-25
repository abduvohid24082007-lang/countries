const dorkEl = document.querySelector(".dark-mode-btn");

dorkEl.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
});
