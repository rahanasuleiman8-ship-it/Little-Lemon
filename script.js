// ===============================
// ELEMENT SELECTORS
// ===============================
const header = document.querySelector(".header");
const hero = document.querySelector(".hero");
const btnMobileNav = document.querySelector(".btn-mobile-nav");
const navLinks = document.querySelectorAll(".nav-link");
const buttonCta = document.querySelector(".button-cta");

// ===============================
// MOBILE NAV TOGGLE
// ===============================
const toggleNav = () => {
  header.classList.toggle("nav-open");
  document.body.classList.toggle("no-scroll");
};

const closeNav = () => {
  header.classList.remove("nav-open");
  document.body.classList.remove("no-scroll");
};

btnMobileNav.addEventListener("click", toggleNav);

// Close when clicking outside menu
document.addEventListener("click", (e) => {
  const isClickInsideNav =
    e.target.closest(".main-nav") || e.target.closest(".btn-mobile-nav");

  if (!isClickInsideNav && header.classList.contains("nav-open")) {
    closeNav();
  }
});

// Close on ESC key
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && header.classList.contains("nav-open")) {
    closeNav();
  }
});

// ===============================
// SMOOTH SCROLLING
// ===============================

// CTA Button Scroll
if (buttonCta) {
  buttonCta.addEventListener("click", () => {
    document.querySelector("section")?.scrollIntoView({
      behavior: "smooth",
    });
  });
}

// Navigation Link Scroll
navLinks.forEach((link) => {
  link.addEventListener("click", (e) => {
    e.preventDefault();

    const targetId = link.getAttribute("href").substring(1);
    const targetSection = document.getElementById(targetId);

    if (targetSection) {
      targetSection.scrollIntoView({
        behavior: "smooth",
      });
    }

    // Close mobile menu after click
    if (header.classList.contains("nav-open")) {
      closeNav();
    }
  });
});

// ===============================
// STICKY NAVIGATION
// ===============================
window.addEventListener("scroll", () => {
  if (window.scrollY > 0) {
    document.body.classList.add("sticky"); // matches .sticky .header in CSS
  } else {
    document.body.classList.remove("sticky");
  }
});

window.addEventListener("scroll", () => {
  const heroHeight = hero.offsetHeight;

  if (window.scrollY > heroHeight - header.offsetHeight) {
    document.body.classList.add("sticky");
  } else {
    document.body.classList.remove("sticky");
  }
});

// ===============================
// RESERVATION FORM LOGIC
// ===============================

let guests = 2;
const guestsCount = document.getElementById("guests-count");

function changeGuests(amount) {
  guests += amount;

  if (guests < 1) guests = 1;
  if (guests > 20) guests = 20;

  guestsCount.textContent = guests;
}

function handleReservation(event) {
  event.preventDefault();

  const name = document.getElementById("res-name").value;
  const email = document.getElementById("res-email").value;
  const date = document.getElementById("res-date").value;
  const time = document.getElementById("res-time").value;

  if (!name || !email || !date || !time) {
    alert("Please fill in all required fields.");
    return;
  }

  const successMessage = document.getElementById("reservation-success");
  successMessage.style.display = "block";

  // Optional: reset form
  document.querySelector(".reservations-form").reset();
  guests = 2;
  guestsCount.textContent = guests;
}

const menuTabs = document.querySelectorAll(".menu-tab");
const menuCategories = document.querySelectorAll(".menu-category");

menuTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    const category = tab.dataset.category;

    // Remove active class from all tabs and categories
    menuTabs.forEach((t) => t.classList.remove("active"));
    menuCategories.forEach((c) => c.classList.remove("active"));

    // Add active class to clicked tab and corresponding category
    tab.classList.add("active");
    document.getElementById(category).classList.add("active");
  });
});
