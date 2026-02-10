// DOM Elements
const menuToggle = document.getElementById("menu-toggle");
const menuClose = document.getElementById("menu-close");
const mobileMenu = document.getElementById("mobile-menu");
const overlay = document.getElementById("overlay");
const dropdownToggles = document.querySelectorAll(".dropdown-toggle");

// Toggle mobile menu
function openMenu() {
  mobileMenu.classList.remove("translate-x-full");
  overlay.classList.remove("hidden");
  document.body.classList.add("overflow-hidden");
}

function closeMenu() {
  mobileMenu.classList.add("translate-x-full");
  overlay.classList.add("hidden");
  document.body.classList.remove("overflow-hidden");
}

// Event listeners
menuToggle.addEventListener("click", openMenu);
menuClose.addEventListener("click", closeMenu);
overlay.addEventListener("click", closeMenu);

// Dropdown toggles
dropdownToggles.forEach((toggle) => {
  toggle.addEventListener("click", () => {
    const dropdown = toggle.nextElementSibling;
    const arrow = toggle.querySelector(".arrow-icon");

    // Toggle dropdown visibility
    dropdown.classList.toggle("hidden");

    // Rotate arrow
    arrow.classList.toggle("rotate-180");
  });
});

// Close menu on Escape key
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeMenu();
  }
});
