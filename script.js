// Theme Toggle
const btn = document.getElementById("themeToggle");
btn.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  const mode = document.body.classList.contains("dark") ? "dark" : "light";
  localStorage.setItem("theme", mode);
});

// Load saved theme
if (localStorage.getItem("theme") === "dark") {
  document.body.classList.add("dark");
}

// Add delay to fade-in elements
document.querySelectorAll(".fade-in").forEach((el, i) => {
  const delay = el.dataset.delay || "0s";
  el.style.animationDelay = delay;
});
