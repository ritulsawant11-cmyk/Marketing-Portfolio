/* Minimal vanilla JS for mobile navigation and sector tag filtering
   (including ?sector= URL query support from homepage sector cards).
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

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && navLinks.classList.contains("is-open")) {
        closeNav();
        navToggle.focus();
      }
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeNav);
    });
  }

  // Sector filter for card grids (case-studies.html and my-campaigns.html)
  const filterBar = document.querySelector("[data-filter-bar]");
  const cardGrid = document.querySelector("[data-filter-grid]");

  if (filterBar && cardGrid) {
    const buttons = Array.from(filterBar.querySelectorAll("[data-filter]"));
    const cards = Array.from(cardGrid.querySelectorAll("[data-category]"));

    const applyFilter = (selected) => {
      const matched = buttons.some((b) => b.getAttribute("data-filter") === selected);
      const active = matched ? selected : "all";

      buttons.forEach((btn) => {
        btn.setAttribute("aria-pressed", String(btn.getAttribute("data-filter") === active));
      });

      cards.forEach((card) => {
        const category = card.getAttribute("data-category");
        card.hidden = !(active === "all" || category === active);
      });
    };

    buttons.forEach((button) => {
      button.addEventListener("click", () => {
        const selected = button.getAttribute("data-filter");
        applyFilter(selected);

        // Keep URL query cleanly in sync without reloading
        const url = new URL(window.location.href);
        if (selected === "all") {
          url.searchParams.delete("sector");
        } else {
          url.searchParams.set("sector", selected);
        }
        window.history.replaceState({}, "", url);
      });
    });

    // Apply initial ?sector= filter if linked from homepage sector cards
    const initialSector = new URLSearchParams(window.location.search).get("sector");
    if (initialSector) {
      applyFilter(initialSector.toLowerCase());
    }
  }
})();
