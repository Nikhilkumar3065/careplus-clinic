// ========================================
// CarePlus Clinic - JavaScript
// ========================================

document.addEventListener("DOMContentLoaded", function () {

    // ========================================
    // Mobile Navigation
    // ========================================

    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");

    if (menuToggle && navLinks) {

        function closeMenu() {
            navLinks.classList.remove("show");
            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.innerHTML = "&#9776;";
        }

        menuToggle.addEventListener("click", function () {

            const isOpen = navLinks.classList.toggle("show");

            menuToggle.setAttribute("aria-expanded", String(isOpen));

            if (isOpen) {
                menuToggle.innerHTML = "&times;";
            } else {
                menuToggle.innerHTML = "&#9776;";
            }

        });

        // Close menu when a navigation link is clicked

        navLinks.querySelectorAll("a").forEach(function (link) {

            link.addEventListener("click", closeMenu);

        });

        // Close menu when clicking outside

        document.addEventListener("click", function (event) {

            if (
                !navLinks.contains(event.target) &&
                !menuToggle.contains(event.target)
            ) {
                closeMenu();
            }

        });

        // Close menu when Escape is pressed

        document.addEventListener("keydown", function (event) {

            if (event.key === "Escape") {
                closeMenu();
            }

        });

        // Reset menu on desktop screens

        window.addEventListener("resize", function () {

            if (window.innerWidth > 768) {
                closeMenu();
            }

        });

    }


    // ========================================
    // Active Navigation Link
    // ========================================

    const currentPage =
        window.location.pathname.split("/").pop() || "index.html";

    const navigationLinks =
        document.querySelectorAll(".nav-links a");

    navigationLinks.forEach(function (link) {

        link.classList.remove("active");
        link.removeAttribute("aria-current");

        if (link.getAttribute("href") === currentPage) {

            link.classList.add("active");
            link.setAttribute("aria-current", "page");

        }

    });


    // ========================================
    // Demo Appointment Form
    // ========================================

    const appointmentForm =
        document.getElementById("appointmentForm");

    const formMessage =
        document.getElementById("formMessage");

    if (appointmentForm && formMessage) {

        appointmentForm.addEventListener("submit", function (event) {

            event.preventDefault();

            if (!appointmentForm.checkValidity()) {

                appointmentForm.reportValidity();
                return;

            }

            formMessage.textContent =
                "Demo form submitted successfully. " +
                "No appointment has been booked and no data has been sent.";

            appointmentForm.reset();

        });

    }


    // ========================================
    // Prevent Selection of Past Dates
    // ========================================

    const appointmentDate =
        document.getElementById("appointmentDate");

    if (appointmentDate) {

        const today = new Date();

        const year = today.getFullYear();

        const month = String(
            today.getMonth() + 1
        ).padStart(2, "0");

        const day = String(
            today.getDate()
        ).padStart(2, "0");

        appointmentDate.min =
            `${year}-${month}-${day}`;

    }


    // ========================================
    // Website Initialization
    // ========================================

    console.log("CarePlus Clinic initialized successfully.");

});