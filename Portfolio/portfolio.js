document.addEventListener("DOMContentLoaded", () => {
    const cards = document.querySelectorAll(".project-card, .skills-section");

    if (cards.length > 0) {
        cards.forEach((el) => el.classList.add("js-reveal"));

        if ("IntersectionObserver" in window) {
            const observer = new IntersectionObserver(
                (entries) => {
                    entries.forEach((entry) => {
                        if (entry.isIntersecting) {
                            entry.target.classList.add("is-visible");
                            observer.unobserve(entry.target);
                        }
                    });
                },
                { threshold: 0.12 }
            );

            cards.forEach((el) => observer.observe(el));
        } else {
            cards.forEach((el) => el.classList.add("is-visible"));
        }
    }

    const skillPills = document.querySelectorAll(".skill-pill");
    skillPills.forEach((pill) => {
        pill.setAttribute("role", "button");
        pill.setAttribute("tabindex", "0");

        const toggleSelect = () => {
            pill.classList.toggle("is-selected");
        };

        pill.addEventListener("click", toggleSelect);
        pill.addEventListener("keydown", (e) => {
            if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                toggleSelect();
            }
        });
    });

    const techSpans = document.querySelectorAll(".tech-tags span");
    techSpans.forEach((tag) => {
        tag.style.cursor = "pointer";
        tag.addEventListener("click", () => {
            const selectedTech = tag.textContent.trim().toLowerCase();
            const allCards = document.querySelectorAll(".project-card");

            const alreadyActive = tag.classList.contains("is-active");
            techSpans.forEach((t) => t.classList.remove("is-active"));
            allCards.forEach((c) => c.classList.remove("is-highlighted"));

            if (!alreadyActive) {
                tag.classList.add("is-active");
                allCards.forEach((card) => {
                    const cardTechs = Array.from(card.querySelectorAll(".tech-tags span")).map(
                        (s) => s.textContent.trim().toLowerCase()
                    );
                    if (cardTechs.includes(selectedTech)) {
                        card.classList.add("is-highlighted");
                    }
                });
            }
        });
    });

    const footerYearText = document.querySelector(".site-footer .footer-content p");
    if (footerYearText) {
        const currentYear = new Date().getFullYear();
        footerYearText.textContent = footerYearText.textContent.replace(
            /©\s*\d{4}/,
            `© ${currentYear}`
        );
    }
});