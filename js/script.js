
document.addEventListener("DOMContentLoaded", () => {

    console.log("InterviewPrep landing page loaded successfully.");

    // =====================================
    // 1. MOBILE NAVIGATION
    // =====================================

    const menuToggle = document.getElementById("menu-toggle");
    const mobileMenu = document.getElementById("mobile-menu");

    if (menuToggle && mobileMenu) {

        // Open and close mobile navigation
        menuToggle.addEventListener("click", () => {

            const isExpanded =
                menuToggle.getAttribute("aria-expanded") === "true";

            mobileMenu.classList.toggle("hidden");

            const newExpandedState = !isExpanded;

            menuToggle.setAttribute(
                "aria-expanded",
                String(newExpandedState)
            );

            menuToggle.setAttribute(
                "aria-label",
                newExpandedState
                    ? "Close navigation menu"
                    : "Open navigation menu"
            );

            menuToggle.textContent = newExpandedState ? "✕" : "☰";
        });

        // Close mobile menu after selecting a navigation link
        mobileMenu.querySelectorAll("a").forEach(link => {

            link.addEventListener("click", () => {

                mobileMenu.classList.add("hidden");

                menuToggle.setAttribute("aria-expanded", "false");
                menuToggle.setAttribute(
                    "aria-label",
                    "Open navigation menu"
                );

                menuToggle.textContent = "☰";
            });

        });

        // Close mobile menu when Escape key is pressed
        document.addEventListener("keydown", (event) => {

            if (
                event.key === "Escape" &&
                !mobileMenu.classList.contains("hidden")
            ) {

                mobileMenu.classList.add("hidden");

                menuToggle.setAttribute("aria-expanded", "false");
                menuToggle.setAttribute(
                    "aria-label",
                    "Open navigation menu"
                );

                menuToggle.textContent = "☰";
                menuToggle.focus();
            }

        });

    } else {
        console.warn("Mobile navigation elements were not found.");
    }


    // =====================================
    // 2. EARLY ACCESS INTEREST FORM
    // =====================================

    const interestForm = document.getElementById("interest-form");
    const formMessage = document.getElementById("form-message");

    if (interestForm && formMessage) {

        interestForm.addEventListener("submit", (event) => {

            event.preventDefault();

            // Validate form fields
            if (!interestForm.checkValidity()) {

                interestForm.reportValidity();
                return;

            }

            const nameInput = document.getElementById("user-name");

            const name = nameInput
                ? nameInput.value.trim()
                : "there";

            // Display success confirmation
            formMessage.textContent =
                `Thank you, ${name}! Your interest has been recorded in this demo.`;

            formMessage.classList.remove("hidden");

            // Reset form fields
            interestForm.reset();

            console.log("Interest form demonstration submitted.");

        });

    } else {
        console.warn("Interest form elements were not found.");
    }

});
