
// 1. SELECT THE HTML ELEMENTS

// Find the hamburger button using its ID.
const menuToggle = document.querySelector("#menuToggle");

// Find the navigation menu using its ID.
const siteNav = document.querySelector("#siteNav");

// 2. CHECK THAT BOTH ELEMENTS EXIST

if (menuToggle && siteNav) {

  // This function closes the mobile navigation.
  function closeMenu() {

    // Update the button's expanded state.
    menuToggle.setAttribute("aria-expanded", "false");

    // Update its accessible label.
    menuToggle.setAttribute("aria-label", "Open navigation menu");

    // Remove the class that displays the menu.
    siteNav.classList.remove("is-open");
  }

  // 3. TOGGLE THE MENU WHEN THE BUTTON IS CLICKED

  menuToggle.addEventListener("click", () => {

    // Check whether the menu is currently open.
    const isOpen =
      menuToggle.getAttribute("aria-expanded") === "true";

    // Change the state to its opposite.
    menuToggle.setAttribute("aria-expanded", String(!isOpen));

    // Update the accessible button label.
    menuToggle.setAttribute(
      "aria-label",
      !isOpen ? "Close navigation menu" : "Open navigation menu"
    );

    // Add or remove the class that controls visibility.
    siteNav.classList.toggle("is-open", !isOpen);

  });

  // 4. CLOSE THE MENU AFTER A NAVIGATION LINK IS CLICKED

  // Select every link inside the navigation menu.
  const navLinks = siteNav.querySelectorAll("a");

  navLinks.forEach((link) => {

    // Close the menu when a visitor selects a link.
    link.addEventListener("click", closeMenu);

  });

  // 5. CLOSE THE MENU WHEN ESCAPE IS PRESSED

  document.addEventListener("keydown", (event) => {

    if (event.key === "Escape") {
      closeMenu();
    }

  });

  // 6. CLOSE THE MOBILE MENU WHEN RETURNING TO DESKTOP

  window.addEventListener("resize", () => {

    if (window.innerWidth > 760) {
      closeMenu();
    }

  });

}

// Confirm the script is connected successfully.
console.log("Palm & Pepper navigation is ready!");
