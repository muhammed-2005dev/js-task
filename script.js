const toggleButton = document.getElementById("theme-toggle");
const iconSun = document.getElementById("icon-sun");
const iconMoon = document.getElementById("icon-moon");
const toggleLabel = document.getElementById("toggle-label");

const savedTheme = localStorage.getItem("theme");
if (savedTheme) {
  document.documentElement.setAttribute("data-theme", savedTheme);
  updateIcons(savedTheme);
} else {
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  const defaultTheme = prefersDark ? "dark" : "light";
  document.documentElement.setAttribute("data-theme", defaultTheme);
  updateIcons(defaultTheme);
}


toggleButton.addEventListener("click", () => {
  let currentTheme = document.documentElement.getAttribute("data-theme");
  let newTheme = currentTheme === "dark" ? "light" : "dark";

  document.documentElement.setAttribute("data-theme", newTheme);
  localStorage.setItem("theme", newTheme);
  updateIcons(newTheme);
});

function updateIcons(theme) {
  if (theme === "dark") {
    iconMoon.hidden = true;
    iconSun.hidden = false;
    toggleLabel.textContent = "Light mode";
  } else {
    iconMoon.hidden = false;
    iconSun.hidden = true;
    toggleLabel.textContent = "Dark mode";
  }
}
const customizeBtn = document.getElementById("customize-btn");
const customizePanel = document.getElementById("customize-panel");
const colorOptions = document.querySelectorAll(".color-option");


customizeBtn.addEventListener("click", () => {
  customizePanel.classList.toggle("open");
});


colorOptions.forEach(btn => {
  btn.addEventListener("click", () => {
    let color = btn.getAttribute("data-color");
    document.documentElement.style.setProperty("--primary-color", color);
    localStorage.setItem("primaryColor", color);
  });
});


const savedColor = localStorage.getItem("primaryColor");
if (savedColor) {
  document.documentElement.style.setProperty("--primary-color", savedColor);
}