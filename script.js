// Menu button for phones
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

menuToggle.addEventListener("click", function () {
  navLinks.classList.toggle("open");
});

// Dark mode
const themeToggle = document.getElementById("theme-toggle");

function setTheme(theme) {
  if (theme === "dark") {
    document.body.classList.add("dark");
    themeToggle.textContent = "Light";
    themeToggle.setAttribute("aria-label", "Switch to light mode");
  } else {
    document.body.classList.remove("dark");
    themeToggle.textContent = "Dark";
    themeToggle.setAttribute("aria-label", "Switch to dark mode");
  }

  localStorage.setItem("theme", theme);
}

// use the theme from last time
if (localStorage.getItem("theme") === "dark") {
  setTheme("dark");
}

themeToggle.addEventListener("click", function () {
  if (document.body.classList.contains("dark")) {
    setTheme("light");
  } else {
    setTheme("dark");
  }
});
