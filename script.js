
// =====================================
// WOMEN EMPOWERMENT CELL - JAVASCRIPT
// =====================================

// Mobile navigation
const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".navigation");

if (menuButton && navigation) {
    menuButton.addEventListener("click", function () {
        const isOpen = navigation.classList.toggle("show");
        menuButton.setAttribute("aria-expanded", isOpen);
        menuButton.textContent = isOpen ? "✕" : "☰";
    });
}

// Automatically update copyright year
const yearElement = document.getElementById("year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}

// Contact form demonstration
const contactForm = document.getElementById("contactForm");

if (contactForm) {
    contactForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const formMessage = document.getElementById("formMessage");

        formMessage.textContent =
            "Thank you for reaching out! This is a demo form. Connect a form service to receive messages.";

        contactForm.reset();
    });
}
