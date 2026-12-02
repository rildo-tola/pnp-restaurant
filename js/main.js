
// ========================================
// PALM & PEPPER
// DAY 37: NAVIGATION AND MENU FILTERS
// ========================================


// ========================================
// 1. MOBILE NAVIGATION
// ========================================

// Find the hamburger button in the HTML.
const menuToggle = document.querySelector("#menuToggle");

// Find the mobile navigation menu.
const siteNav = document.querySelector("#siteNav");


// Only run the navigation code if both elements exist.
if (menuToggle && siteNav) {

  // Function used to close the mobile menu.
  function closeMenu() {

    // Tell the browser and assistive technology
    // that the menu is now closed.
    menuToggle.setAttribute("aria-expanded", "false");

    // Update the accessible button description.
    menuToggle.setAttribute("aria-label", "Open navigation menu");

    // Remove the class that makes the menu visible.
    siteNav.classList.remove("is-open");
  }


  // Listen for clicks on the hamburger button.
  menuToggle.addEventListener("click", () => {

    // Find out whether the menu is currently open.
    const isOpen =
      menuToggle.getAttribute("aria-expanded") === "true";

    // Change the expanded state to the opposite value.
    menuToggle.setAttribute("aria-expanded", String(!isOpen));

    // Update the button's accessible label.
    menuToggle.setAttribute(
      "aria-label",
      !isOpen ? "Close navigation menu" : "Open navigation menu"
    );

    // Show or hide the navigation menu.
    siteNav.classList.toggle("is-open", !isOpen);

  });


  // Select all links inside the navigation.
  const navLinks = siteNav.querySelectorAll("a");

  // Close the menu when a navigation link is selected.
  navLinks.forEach((link) => {

    link.addEventListener("click", closeMenu);

  });


  // Close the menu when Escape is pressed.
  document.addEventListener("keydown", (event) => {

    if (event.key === "Escape") {
      closeMenu();
    }

  });


  // Close the mobile menu when resizing to desktop.
  window.addEventListener("resize", () => {

    if (window.innerWidth > 760) {
      closeMenu();
    }

  });

}


// ========================================
// 2. MENU CATEGORY FILTERS
// ========================================

// Select all menu filter buttons.
const menuFilterButtons =
  document.querySelectorAll(".menu-filter");

// Select all food cards.
const menuCards =
  document.querySelectorAll(".menu-card");

// Select the text that reports the number of visible items.
const menuStatus =
  document.querySelector("#menuStatus");


// Only set up filtering if buttons and cards exist.
if (menuFilterButtons.length > 0 && menuCards.length > 0) {

  // Give every filter button a click event.
  menuFilterButtons.forEach((button) => {

    button.addEventListener("click", () => {

      // Read the category from the clicked button.
      const selectedFilter = button.dataset.filter;

      // Keep track of how many cards are displayed.
      let visibleCount = 0;


      // Update which filter button looks selected.
      menuFilterButtons.forEach((filterButton) => {

        const isSelected = filterButton === button;

        // Apply or remove the active styling.
        filterButton.classList.toggle("is-active", isSelected);

        // Communicate the selected state accessibly.
        filterButton.setAttribute(
          "aria-pressed",
          String(isSelected)
        );

      });


      // Check every menu card.
      menuCards.forEach((card) => {

        // Read the category assigned to this card.
        const category = card.dataset.category;

        // Show all cards when "all" is selected.
        // Otherwise, show only matching categories.
        const shouldShow =
          selectedFilter === "all" ||
          category === selectedFilter;

        // The hidden property controls whether the card displays.
        card.hidden = !shouldShow;

        // Count only visible cards.
        if (shouldShow) {
          visibleCount++;
        }

      });


      // Update the number of items currently displayed.
      if (menuStatus) {

        menuStatus.textContent =
          `Showing ${visibleCount} menu item${visibleCount === 1 ? "" : "s"}.`;

      }

    });

  });

}


// ========================================
// 3. CONFIRM THE JAVASCRIPT IS CONNECTED
// ========================================

console.log("Palm & Pepper website is running successfully!");
