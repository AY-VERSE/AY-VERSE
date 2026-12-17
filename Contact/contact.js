// Auto-update copyright year
document.getElementById("year").textContent = new Date().getFullYear();

// Fade-in animation on scroll
const observer = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                observer.unobserve(entry.target);
            }
        });
    },
    { threshold: 0.15 }
);

document.querySelectorAll(".fade-in").forEach((section) => {
    observer.observe(section);
});

// Copy Gmail address to clipboard
const copyEmailBtn = document.getElementById("copyEmailBtn");
const formStatus = document.getElementById("formStatus");

copyEmailBtn.addEventListener("click", async () => {
    const email = copyEmailBtn.dataset.email;
    try {
        await navigator.clipboard.writeText(email);
        const originalText = copyEmailBtn.textContent;
        copyEmailBtn.textContent = "Copied!";
        setTimeout(() => {
            copyEmailBtn.textContent = originalText;
        }, 1800);
    } catch {
        formStatus.textContent = `Gmail: ${email}`;
        formStatus.className = "form-status success";
    }
});

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    if (!name || !email || !message) {
        formStatus.textContent = "Please fill in all fields before sending.";
        formStatus.className = "form-status error";
        return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
        formStatus.textContent = "Please enter a valid email address.";
        formStatus.className = "form-status error";
        return;
    }

    formStatus.textContent = "Message validated! Connect a backend or form service to send it live.";
    formStatus.className = "form-status success";
    contactForm.reset();
});