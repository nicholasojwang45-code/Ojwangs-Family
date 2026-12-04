
document.addEventListener("DOMContentLoaded", function () {

    // MOBILE NAVIGATION
    const menuButton = document.querySelector(".menu-toggle");
    const navLinks = document.querySelector(".nav-links");

    if (menuButton && navLinks) {

        menuButton.addEventListener("click", function () {

            const isOpen = navLinks.classList.toggle("active");

            menuButton.setAttribute("aria-expanded", isOpen);

            menuButton.textContent = isOpen ? "×" : "☰";
        });

        // Close menu after clicking a navigation link
        navLinks.querySelectorAll("a").forEach(function (link) {

            link.addEventListener("click", function () {

                navLinks.classList.remove("active");

                menuButton.setAttribute("aria-expanded", "false");

                menuButton.textContent = "☰";
            });

        });

    }

    // AUTOMATIC FOOTER YEAR
    const yearElements = document.querySelectorAll(".copyright-year");

    yearElements.forEach(function (element) {
        element.textContent = new Date().getFullYear();
    });

});
