document.addEventListener("DOMContentLoaded", () => {
    // Mobile navigation drawer toggle
    const navToggle = document.querySelector(".nav-toggle");
    const navLinks = document.querySelector(".nav-links");

    if (navToggle && navLinks) {
        const closeMenu = () => {
            navLinks.classList.remove("is-open");
            navToggle.setAttribute("aria-expanded", "false");
        };

        navToggle.addEventListener("click", (event) => {
            event.stopPropagation();
            const isOpen = navLinks.classList.toggle("is-open");
            navToggle.setAttribute("aria-expanded", String(isOpen));
        });

        document.addEventListener("click", (event) => {
            if (
                navLinks.classList.contains("is-open") &&
                !navLinks.contains(event.target) &&
                !navToggle.contains(event.target)
            ) {
                closeMenu();
            }
        });

        document.addEventListener("keydown", (event) => {
            if (event.key === "Escape" && navLinks.classList.contains("is-open")) {
                closeMenu();
                navToggle.focus();
            }
        });

        navLinks.querySelectorAll("a").forEach((link) => {
            link.addEventListener("click", closeMenu);
        });
    }

    // Project category filtering on Projects page
    const filterButtons = document.querySelectorAll(".filter-btn");
    const projectsGrid = document.getElementById("projectsGrid");

    if (filterButtons.length && projectsGrid) {
        const projectCards = projectsGrid.querySelectorAll(".project-card");

        filterButtons.forEach((button) => {
            button.addEventListener("click", () => {
                const filter = button.dataset.filter;

                filterButtons.forEach((btn) => btn.classList.remove("is-active"));
                button.classList.add("is-active");

                let visibleCount = 0;
                projectCards.forEach((card) => {
                    const matches = filter === "all" || card.dataset.category === filter;
                    card.hidden = !matches;
                    if (matches) visibleCount += 1;
                });

                projectsGrid.classList.toggle("is-single", visibleCount === 1);
            });
        });
    }

    // Copy-to-clipboard buttons on Contact page
    document.querySelectorAll(".copy-btn").forEach((button) => {
        button.addEventListener("click", async () => {
            const value = button.dataset.copy;
            if (!value) return;

            const label = button.querySelector("span") || button;
            const originalText = label.textContent;

            try {
                if (navigator.clipboard && navigator.clipboard.writeText) {
                    await navigator.clipboard.writeText(value);
                } else {
                    const helper = document.createElement("textarea");
                    helper.value = value;
                    helper.setAttribute("readonly", "");
                    helper.style.position = "absolute";
                    helper.style.left = "-9999px";
                    document.body.appendChild(helper);
                    helper.select();
                    document.execCommand("copy");
                    document.body.removeChild(helper);
                }

                button.classList.add("copied");
                label.textContent = "Copied!";
                window.setTimeout(() => {
                    button.classList.remove("copied");
                    label.textContent = originalText;
                }, 2000);
            } catch {
                label.textContent = "Copy failed";
                window.setTimeout(() => {
                    label.textContent = originalText;
                }, 2000);
            }
        });
    });

    // Contact form validation and mailto handoff
    const contactForm = document.getElementById("contactForm");
    const feedback = document.getElementById("formFeedback");

    if (contactForm && feedback) {
        contactForm.addEventListener("submit", (event) => {
            event.preventDefault();

            const name = contactForm.querySelector("#name").value.trim();
            const email = contactForm.querySelector("#email").value.trim();
            const subject = contactForm.querySelector("#subject").value.trim();
            const message = contactForm.querySelector("#message").value.trim();

            feedback.className = "form-feedback is-visible";

            if (!name || !email || !message) {
                feedback.classList.add("is-error");
                feedback.textContent = "Please fill in your name, email address, and message.";
                return;
            }

            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailPattern.test(email)) {
                feedback.classList.add("is-error");
                feedback.textContent = "Please enter a valid email address.";
                return;
            }

            const mailSubject = encodeURIComponent(subject || `Portfolio Message from ${name}`);
            const mailBody = encodeURIComponent(
                `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
            );

            feedback.classList.add("is-success");
            feedback.textContent = `Thanks, ${name}! Your message is ready—opening your email client now.`;

            window.location.href = `mailto:fathimathulhannap77@gmail.com?subject=${mailSubject}&body=${mailBody}`;
            contactForm.reset();
        });
    }
});
