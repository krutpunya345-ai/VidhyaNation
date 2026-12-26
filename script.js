/* ==========================================================
            VIDHYANATION ACADEMY
            PREMIUM SCRIPT.JS
========================================================== */
document.addEventListener("DOMContentLoaded", () => {
    const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;
    /* ======================================================
                    FAQ ACCORDION
    ====================================================== */
    
const faqItems = document.querySelectorAll(".faq-item");

function setFaqState(item, expanded) {
    const button = item.querySelector(".faq-question");
    const answer = item.querySelector(".faq-answer");

    item.classList.toggle("active", expanded);

    if (button) {
        button.setAttribute("aria-expanded", String(expanded));
    }

    if (answer) {
        answer.setAttribute("aria-hidden", String(!expanded));
    }
}

faqItems.forEach((item, index) => {

    item.classList.add(
        index % 2 === 0 ? "from-left" : "from-right"
    );

    const button = item.querySelector(".faq-question");
    const answer = item.querySelector(".faq-answer");

    if (!button || !answer) return;

    if (!answer.id) {
        answer.id = `faq-answer-${index + 1}`;
    }

    button.setAttribute("aria-controls", answer.id);

    setFaqState(item, item.classList.contains("active"));

    button.addEventListener("click", (e) => {

        const shouldOpen = !item.classList.contains("active");

        faqItems.forEach(other => {
            setFaqState(other, false);
        });

        setFaqState(item, shouldOpen);

        // Preserve desktop gold ripple effect
        if (
            window.innerWidth > 768 &&
            !prefersReducedMotion &&
            e.detail > 0
        ) {
            const ripple = document.createElement("span");

            ripple.classList.add("ripple");
            ripple.setAttribute("aria-hidden", "true");

            const rect = item.getBoundingClientRect();

            ripple.style.left =
                (e.clientX - rect.left) + "px";

            ripple.style.top =
                (e.clientY - rect.top) + "px";

            item.appendChild(ripple);

            setTimeout(() => {
                ripple.remove();
            }, 700);
        }
    });
});

    /* ======================================================
            TESTIMONIAL CARD REVEAL
    ====================================================== */
  const testimonialCards =
    document.querySelectorAll(".testimonial-card");
    /* ======================================================
                OPTIONAL FLOAT EFFECT
    ====================================================== */
if (
    !prefersReducedMotion &&
    window.matchMedia(
        "(min-width: 769px) and (hover: hover) and (pointer: fine)"
    ).matches
) {
    testimonialCards.forEach((card) => {
       let ticking = false;
card.addEventListener("mousemove", (e) => {
    if (ticking) return;
    ticking = true;
    const cx = e.clientX, cy = e.clientY;
    requestAnimationFrame(() => {
        const rect = card.getBoundingClientRect();
        const rotateY = (((cx - rect.left) / rect.width) - 0.5) * 10;
        const rotateX = (((cy - rect.top) / rect.height) - 0.5) * -10;
        card.style.transform =
            `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px)`;
        ticking = false;
    });
});
    card.addEventListener("mouseleave", () => {
        card.style.transform = "";
    });
});
}
/* =====================================================
            PREMIUM SCROLL REVEAL
===================================================== */

const revealElements = document.querySelectorAll(
    ".highlight-card, .feature-card, .testimonial-card, .faq-item"
);

if (
    prefersReducedMotion ||
    !("IntersectionObserver" in window)
) {
    revealElements.forEach(el => {
        el.classList.add("show");
    });
} else if (revealElements.length) {

    const revealObserver = new IntersectionObserver(
        entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("show");
                    revealObserver.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.15 }
    );

    revealElements.forEach(el => {
        revealObserver.observe(el);
    });
}

/* ======================================================
            PREMIUM COUNTER ANIMATION
====================================================== */
const counters = document.querySelectorAll(".counter");

if (
     window.matchMedia("(max-width: 768px)").matches ||
    prefersReducedMotion ||
    !("IntersectionObserver" in window)
) {
    counters.forEach(counter => {
        counter.textContent = counter.dataset.target;
    });
} else {
    const counterObserver = new IntersectionObserver(
        entries => {
            entries.forEach(entry => {
                if (!entry.isIntersecting) return;
                const counter = entry.target;
                const target = Number(counter.dataset.target);
                let current = 0;
                const increment = target / 40;
                function updateCounter() {
                    current += increment;
                    if (current < target) {
                        counter.textContent = Math.ceil(current);
                        requestAnimationFrame(updateCounter);
                    } else {
                        counter.textContent = target;
                    }
                }
                updateCounter();
                counterObserver.unobserve(counter);
            });
        },
        { threshold: 0.5 }
    );
    counters.forEach(counter => {
        counterObserver.observe(counter);
    });
}
/* ======================================================
                BACK TO TOP
====================================================== */
const backToTop = document.getElementById("backToTop");

if (backToTop) {

    function updateBackToTop() {
        backToTop.classList.toggle(
            "show",
            window.scrollY > 300
        );
    }

    window.addEventListener(
        "scroll",
        updateBackToTop,
        { passive: true }
    );

    updateBackToTop();

    backToTop.addEventListener("click", () => {
        window.scrollTo({
            top: 0,
            behavior: prefersReducedMotion
                ? "instant"
                : "smooth"
        });
    });
}
/* =====================================================
                FREE DEMO MODAL
===================================================== */
const demoModal = document.getElementById("demoModal");
const closeDemo = document.querySelector(".close-demo");
/* Open from every button */
document.querySelectorAll(".open-demo").forEach(button => {
    button.addEventListener("click", function (e) {
        e.preventDefault();
        demoModal.style.display = "flex";
    });
});
/* Close button */
if (closeDemo) {
    closeDemo.addEventListener("click", function () {
        demoModal.style.display = "none";
    });
}
/* Click outside */
window.addEventListener("click", function (e) {
    if (e.target === demoModal) {
        demoModal.style.display = "none";
    }
});

/* FREE DEMO FORM SUBMISSION */

const demoForm = document.getElementById("demoForm");

if (demoForm && !demoForm.hasAttribute("action")) {
    demoForm.addEventListener("submit", function (e) {
        e.preventDefault();

        const text = `🎓 New Free Demo Request
Student Name: ${document.getElementById("studentName").value}
Mobile: ${document.getElementById("studentPhone").value}
Class: ${document.getElementById("studentClass").value}
Subject: ${document.getElementById("studentSubject").value}
Message: ${document.getElementById("studentMessage").value}`;

        window.open(
            `https://wa.me/919171505292?text=${encodeURIComponent(text)}`,
            "_blank"
        );

        demoForm.reset();
        document.getElementById("demoModal").style.display = "none";
    });
}
/* =====================================================
                VNSAT MODAL
===================================================== */
const vnsatModal = document.getElementById("vnsatModal");
const closeVnsat = document.querySelector(".close-vnsat");
document.querySelectorAll(".open-vnsat").forEach(button => {
    button.addEventListener("click", function (e) {
        e.preventDefault();
        vnsatModal.style.display = "flex";
    });
});
if (closeVnsat) {
    closeVnsat.addEventListener("click", function () {
        vnsatModal.style.display = "none";
    });
}
window.addEventListener("click", function (e) {
    if (e.target === vnsatModal) {
        vnsatModal.style.display = "none";
    }
});
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
const overlay = document.querySelector(".mobile-overlay");
if (menuToggle) {
    menuToggle.onclick = function () {
        navLinks.classList.toggle("active");
        overlay.classList.toggle("active");
    }
}
if (overlay) {
    overlay.onclick = function () {
        navLinks.classList.remove("active");
        overlay.classList.remove("active");
    }
}
/* =====================================
      TOPPER SCROLL ANIMATION
===================================== */
const topperCards = document.querySelectorAll(".topper-item");

if (
    prefersReducedMotion ||
    !("IntersectionObserver" in window)
) {
    topperCards.forEach(card => {
        card.classList.add("show");
    });
} else if (topperCards.length) {

    const topperObserver = new IntersectionObserver(
        entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("show");
                    topperObserver.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.15 }
    );

    topperCards.forEach(card => {
        topperObserver.observe(card);
    });
}

/* =====================================================
            CONTACT FORM SUBMIT TO WHATSAPP
===================================================== */

const contactForm = document.getElementById("contactForm");

if (contactForm) {
    contactForm.addEventListener("submit", function (e) {
        e.preventDefault();

        const name = document.getElementById("contactName").value.trim();
        const phone = document.getElementById("contactPhone").value.trim();
        const email = document.getElementById("contactEmail").value.trim();
        const subject = document.getElementById("contactSubject").value.trim();
        const message = document.getElementById("contactMessage").value.trim();

        const text = `📩 *New VIDHYANATION Enquiry*

👤 Name: ${name}
📱 Mobile: ${phone}
📧 Email: ${email || "Not provided"}
📚 Subject: ${subject || "Not specified"}

💬 Message:
${message || "Not provided"}`;

        window.open(
            `https://wa.me/919171505292?text=${encodeURIComponent(text)}`,
            "_blank",
            "noopener,noreferrer"
        );
    });
}
document.querySelectorAll('form[target="gform_hidden"]').forEach(form => {
    form.addEventListener("submit", () => {
        setTimeout(() => {
            form.reset();
            const modal = form.closest(".demo-modal");
            if (modal) modal.style.display = "none";
            alert("Thank you! We will contact you shortly.");
        }, 500);
    });
});
window.addEventListener('load', () => {
    document.documentElement.classList.add('loaded');
});
});
