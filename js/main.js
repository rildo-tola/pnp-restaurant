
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


// ========================================
// WHATSAPP CONTACT
// ========================================

// Enter the restaurant's approved WhatsApp number here.
// Use international format with digits only.
// Example format: 2348012345678
//
// Leave empty until a real, authorised contact number
// is available. Do not invent or use a stranger's number.

const restaurantWhatsAppNumber = "";


// Select every WhatsApp link on the website.
const whatsappLinks = document.querySelectorAll(
  "[data-whatsapp-link]"
);


// Prepare the message visitors will send.
const whatsappMessage = encodeURIComponent(
  "Hello Palm & Pepper, I would like to make an enquiry."
);


// Check whether a valid phone number has been configured.
const isValidWhatsAppNumber =
  /^\d{10,15}$/.test(restaurantWhatsAppNumber);


// Set up every WhatsApp button.
whatsappLinks.forEach((link) => {

  if (isValidWhatsAppNumber) {

    // Build the WhatsApp link using the configured number.
    link.href =
      `https://wa.me/${restaurantWhatsAppNumber}?text=${whatsappMessage}`;

    // Open WhatsApp in a new tab.
    link.target = "_blank";

    // Prevent the new tab from accessing the original page.
    link.rel = "noopener noreferrer";

    // Make the button available.
    link.removeAttribute("aria-disabled");
    link.removeAttribute("title");

  } else {

    // Keep the link inactive while the number is missing.
    link.href = "#contact";

    // Communicate that the link is not yet available.
    link.setAttribute("aria-disabled", "true");

    link.title =
      "Add an approved WhatsApp number to activate this link.";

    // Prevent visitors from following an unconfigured link.
    link.addEventListener("click", (event) => {

      event.preventDefault();

      console.info(
        "WhatsApp contact has not been configured yet."
      );

    });

  }

});


// ========================================
//  AUTOMATIC COPYRIGHT YEAR
// ========================================

// Find the element displaying the copyright year.
const currentYearElement = document.querySelector("#currentYear");

// Check that the element exists before updating it.
if (currentYearElement) {

  // Get the current year from the visitor's device.
  const currentYear = new Date().getFullYear();

  // Display the year inside the footer.
  currentYearElement.textContent = currentYear;

}

