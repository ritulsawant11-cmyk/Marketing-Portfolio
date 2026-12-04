/* Minimal vanilla JS for mobile navigation and optional card tag filtering.
   The site remains fully readable and navigable if JavaScript is disabled. */

(function () {
  "use strict";

  document.documentElement.classList.add("js-enabled");

  // Mobile navigation toggle
  const navToggle = document.querySelector(".nav-toggle");
  const navLinks = document.getElementById("primary-nav");

  if (navToggle && navLinks) {
    const closeNav = () => {
      navLinks.classList.remove("is-open");
      navToggle.setAttribute("aria-expanded", "false");
    };

    navToggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    // Close menu with Escape key for keyboard accessibility
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && navLinks.classList.contains("is-open")) {
        closeNav();
        navToggle.focus();
      }
    });

    // Close menu when a link is selected on small viewports
    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeNav);
    });
  }

  // Optional tag filter for card grids (used on case-studies.html and my-campaigns.html)
  const filterBar = document.querySelector("[data-filter-bar]");
  const cardGrid = document.querySelector("[data-filter-grid]");

  if (filterBar && cardGrid) {
    const buttons = Array.from(filterBar.querySelectorAll("[data-filter]"));
    const cards = Array.from(cardGrid.querySelectorAll("[data-category]"));

    buttons.forEach((button) => {
      button.addEventListener("click", () => {
        const selected = button.getAttribute("data-filter");

        buttons.forEach((btn) => {
          btn.setAttribute("aria-pressed", String(btn === button));
        });

        cards.forEach((card) => {
          const category = card.getAttribute("data-category");
          const visible = selected === "all" || category === selected;
          card.hidden = !visible;
        });
      });
    });
  }
})();
