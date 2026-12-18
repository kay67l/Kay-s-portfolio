// =============================================
// Kwaku's Portfolio - script.js
// =============================================

// ---------- 1. Mobile menu button ----------
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

menuToggle.addEventListener("click", function () {
  navLinks.classList.toggle("open");

  // Tell screen readers if the menu is open or closed
  const isOpen = navLinks.classList.contains("open");
  menuToggle.setAttribute("aria-expanded", isOpen);
  menuToggle.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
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
      btn.setAttribute("aria-pressed", "false");
    });
    button.classList.add("active");
    button.setAttribute("aria-pressed", "true");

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

// ---------- 4. Contact form check (contact page) ----------
const contactForm = document.getElementById("contact-form");

function showError(input, message) {
  input.classList.add("invalid");
  document.getElementById(input.id + "-error").textContent = message;
}

function clearError(input) {
  input.classList.remove("invalid");
  document.getElementById(input.id + "-error").textContent = "";
}

if (contactForm) {
  contactForm.addEventListener("submit", function (event) {
    event.preventDefault(); // stop the page from reloading

    const nameInput = document.getElementById("name");
    const emailInput = document.getElementById("email");
    const messageInput = document.getElementById("message");
    const formStatus = document.getElementById("form-status");
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    let isValid = true;

    clearError(nameInput);
    clearError(emailInput);
    clearError(messageInput);
    formStatus.textContent = "";

    if (nameInput.value.trim().length < 2) {
      showError(nameInput, "Please enter your name.");
      isValid = false;
    }

    if (!emailPattern.test(emailInput.value.trim())) {
      showError(emailInput, "Please enter a valid email address.");
      isValid = false;
    }

    if (messageInput.value.trim().length < 10) {
      showError(messageInput, "Your message should be at least 10 characters.");
      isValid = false;
    }

    if (isValid) {
      formStatus.textContent =
        "Thanks, " + nameInput.value.trim() + "! Your message was sent. I'll reply soon.";
      contactForm.reset();
    }
  });
}

// ---------- 5. Typing effect (home page) ----------
const typedRole = document.getElementById("typed-role");
const roles = [
  "computer engineering student",
  "web developer",
  "robotics builder",
  "curious learner",
];
let roleIndex = 0;
let charIndex = roles[0].length;
let isDeleting = true;

function typeRole() {
  const currentRole = roles[roleIndex];

  if (isDeleting) {
    charIndex--;
  } else {
    charIndex++;
  }

  typedRole.textContent = currentRole.slice(0, charIndex);

  let delay = isDeleting ? 50 : 100;

  if (!isDeleting && charIndex === currentRole.length) {
    // Finished typing: wait, then start deleting
    isDeleting = true;
    delay = 1800;
  } else if (isDeleting && charIndex === 0) {
    // Finished deleting: move to the next role
    isDeleting = false;
    roleIndex = (roleIndex + 1) % roles.length;
    delay = 400;
  }

  setTimeout(typeRole, delay);
}

// Skip the animation if the visitor prefers less motion
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (typedRole && !reduceMotion) {
  setTimeout(typeRole, 2000);
}

// ---------- 6. Footer year and back to top button ----------
document.getElementById("year").textContent = new Date().getFullYear();

const backToTop = document.getElementById("back-to-top");

window.addEventListener("scroll", function () {
  if (window.scrollY > 400) {
    backToTop.classList.add("show");
  } else {
    backToTop.classList.remove("show");
  }
});

backToTop.addEventListener("click", function () {
  window.scrollTo({ top: 0, behavior: "smooth" });
});
