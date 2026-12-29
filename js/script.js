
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
    // 2. INTEREST REGISTRATION FORM
    // =====================================

    const interestForm = document.getElementById("interest-form");
    const formMessage = document.getElementById("form-message");

    if (interestForm && formMessage) {

        interestForm.addEventListener("submit", async (event) => {

            event.preventDefault();

            // Validate form fields
            if (!interestForm.checkValidity()) {
                interestForm.reportValidity();
                return;
            }

            const nameInput = document.getElementById("user-name");
            const emailInput = document.getElementById("user-email");
            const roleInput = document.getElementById("user-role");

            const submitButton = interestForm.querySelector(
                'button[type="submit"]'
            );

            if (!nameInput || !emailInput || !roleInput || !submitButton) {
                console.error("Required form elements were not found.");
                return;
            }

            // Collect form values
            const formData = {
                name: nameInput.value.trim(),
                email: emailInput.value.trim(),
                role: roleInput.value
            };

            // Show submission state
            submitButton.disabled = true;
            submitButton.textContent = "Submitting...";

            formMessage.textContent = "";
            formMessage.classList.add("hidden");
            formMessage.classList.remove("text-green-400", "text-red-400");

            try {

                // Send registration to Flask backend
                const response = await fetch(
                    "http://127.0.0.1:5000/api/register",
                    {
                        method: "POST",
                        headers: {
                            "Content-Type": "application/json"
                        },
                        body: JSON.stringify(formData)
                    }
                );

                const result = await response.json();

                if (!response.ok) {
                    throw new Error(
                        result.message || "Unable to submit registration."
                    );
                }

                // Display success only after database confirmation
                formMessage.textContent =
                    `Thank you, ${formData.name}! Your interest has been saved successfully.`;

                formMessage.classList.remove("hidden", "text-red-400");
                formMessage.classList.add("text-green-400");

                // Reset form after successful database insertion
                interestForm.reset();

                console.log(
                    "Registration saved successfully. Record ID:",
                    result.id
                );

            } catch (error) {

                // Display error if API or database request fails
                formMessage.textContent =
                    error.message || "Unable to connect to the server.";

                formMessage.classList.remove("hidden", "text-green-400");
                formMessage.classList.add("text-red-400");

                console.error("Registration error:", error);

            } finally {

                // Restore submit button
                submitButton.disabled = false;
                submitButton.textContent = "Submit Interest →";

            }

        });

    } else {
        console.warn("Interest form elements were not found.");
    }

});
