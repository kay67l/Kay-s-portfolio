// =============================================
// Kwaku's Portfolio - script.js
// =============================================

// ---------- 1. Mobile menu button ----------
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

menuToggle.addEventListener("click", function () {
  navLinks.classList.toggle("open");
});

// ---------- 2. Dark mode ----------
const themeToggle = document.getElementById("theme-toggle");

function setTheme(theme) {
  if (theme === "dark") {
    document.body.classList.add("dark");
    themeToggle.textContent = "☀️";
    themeToggle.setAttribute("aria-label", "Switch to light mode");
  } else {
    document.body.classList.remove("dark");
    themeToggle.textContent = "🌙";
    themeToggle.setAttribute("aria-label", "Switch to dark mode");
  }

  // Remember the choice for the next visit
  // (try/catch because some browsers block localStorage)
  try {
    localStorage.setItem("theme", theme);
  } catch (error) {
    console.log("Could not save the theme");
  }
}

// Load the theme that was saved last time
let savedTheme = null;
try {
  savedTheme = localStorage.getItem("theme");
} catch (error) {
  savedTheme = null;
}

if (savedTheme === "dark") {
  setTheme("dark");
}

themeToggle.addEventListener("click", function () {
  if (document.body.classList.contains("dark")) {
    setTheme("light");
  } else {
    setTheme("dark");
  }
});

// ---------- 3. Project filter (projects page) ----------
const filterButtons = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");

filterButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    const category = button.dataset.filter;

    // Highlight the button that was clicked
    filterButtons.forEach(function (btn) {
      btn.classList.remove("active");
    });
    button.classList.add("active");

    // Show the cards that match, hide the rest
    projectCards.forEach(function (card) {
      if (category === "all" || card.dataset.category === category) {
        card.classList.remove("hide");
      } else {
        card.classList.add("hide");
      }
    });
  });
});
