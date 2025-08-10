// Wait for the entire DOM to Load before running the script
document.addEventListener("DOMContentLoaded", () => {
  
  // Select the toggle button and navigation links container
  const toggleBtn = document.querySelector(".navbar__toggle");
  const navLinks = document.querySelector(".navbar__links");

  // Select the dropdown toggle link and its parent list item
  const dropdownToggle = document.querySelector(".dropdown__toggle");
  const dropdown = document.querySelector(".dropdown");


  // If both toggle button and nav links exist, add a click event listener
  if (toggleBtn && navLinks) {
    toggleBtn.addEventListener("click", () => {

      // Toggle the 'open' class to show/hide navigation links on small screens
      navLinks.classList.toggle("open");

      // Update the aria-expanded attribute for accessibility
      toggleBtn.setAttribute("aria-expanded", navLinks.classList.contains("open"));
    });
  }


  // Handle dropdown functionality on small screens only
  if (dropdownToggle && dropdown) {
    dropdownToggle.addEventListener("click", (e) => {
      e.preventDefault();   // Prevent default anchor behavior
      e.stopPropagation();  // Prevent click event from bubbling up

      // Only toggle dropdown on screens smaller than or equal to 540px
      if (window.innerWidth <= 540) {
        dropdown.classList.toggle("open");
      }
    });
  }
});


// Copy to clipboard functionality for all "Copy HTML+CSS" buttons
document.querySelectorAll('.copy__btn').forEach(button => {
  button.addEventListener('click', async () => {

    // Get the ID of the target textarea from the button's data attribute
    const targetId = button.getAttribute('data-target');
    const textarea = document.getElementById(targetId);
    try {
      // Copy the textarea content to the clipboard
      await navigator.clipboard.writeText(textarea.value);
      // Provide user feedback by updating button text 
      button.textContent = "Copied!";
    } catch (err) {
      // If copying fails, log error and show failure message
      console.error("Failed to copy: ", err);
      button.textContent = "Failed to copy";
    }

    // Reset the button text after 1 second
    setTimeout(() => button.textContent = "Copy HTML+CSS", 1000);
  });
});



