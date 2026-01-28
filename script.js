// Loader
window.addEventListener("load", () => {
    document.getElementById("loader").style.display = "none";
});

// Typing Effect
const roles = [
    "Salesforce Architect",
    "Multi-Cloud Specialist",
    "Integration Expert",
    "CI/CD & DevOps Leader"
];

let index = 0;
let charIndex = 0;
const typingElement = document.querySelector(".typing");

function typeEffect() {
    if (charIndex < roles[index].length) {
        typingElement.textContent += roles[index].charAt(charIndex);
        charIndex++;
        setTimeout(typeEffect, 100);
    } else {
        setTimeout(eraseEffect, 2000);
    }
}

function eraseEffect() {
    if (charIndex > 0) {
        typingElement.textContent =
            roles[index].substring(0, charIndex - 1);
        charIndex--;
        setTimeout(eraseEffect, 50);
    } else {
        index = (index + 1) % roles.length;
        setTimeout(typeEffect, 500);
    }
}

typeEffect();
// Navbar scroll effect
const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
        navbar.classList.add("scrolled");
    } else {
        navbar.classList.remove("scrolled");
    }
});

// Mobile toggle
const toggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

toggle.addEventListener("click", () => {
    navLinks.classList.toggle("open");
});

// Active link on click
document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        document.querySelectorAll(".nav-links a").forEach(l => l.classList.remove("active"));
        link.classList.add("active");
        navLinks.classList.remove("open");
    });
});

// About section counters
const counters = document.querySelectorAll(".counter");
let counterStarted = false;

function startCounters() {
    counters.forEach(counter => {
        const target = +counter.getAttribute("data-target");
        let count = 0;
        const speed = target / 100;

        const updateCounter = () => {
            if (count < target) {
                count += speed;
                counter.innerText = Math.ceil(count);
                requestAnimationFrame(updateCounter);
            } else {
                counter.innerText = target + "+";
            }
        };

        updateCounter();
    });
}

window.addEventListener("scroll", () => {
    const aboutSection = document.querySelector("#about");
    const sectionTop = aboutSection.getBoundingClientRect().top;

    if (sectionTop < window.innerHeight - 150 && !counterStarted) {
        startCounters();
        counterStarted = true;
    }
});
// Skills reveal animation
const skillCards = document.querySelectorAll(".skill-category");

const revealSkills = () => {
    skillCards.forEach(card => {
        const top = card.getBoundingClientRect().top;
        if (top < window.innerHeight - 100) {
            card.style.opacity = "1";
            card.style.transform = "translateY(0)";
        }
    });
};

skillCards.forEach(card => {
    card.style.opacity = "0";
    card.style.transform = "translateY(40px)";
});

window.addEventListener("scroll", revealSkills);
// Experience toggle
document.querySelectorAll(".exp-toggle").forEach(btn => {
    btn.addEventListener("click", () => {
        const details = btn.nextElementSibling;
        const isOpen = details.style.display === "block";

        document.querySelectorAll(".exp-details").forEach(d => d.style.display = "none");
        document.querySelectorAll(".exp-toggle").forEach(b => b.innerText = "View Key Contributions");

        if (!isOpen) {
            details.style.display = "block";
            btn.innerText = "Hide Details";
        }
    });
});

// Reveal animation
const experienceItems = document.querySelectorAll(".experience-item");

experienceItems.forEach(item => {
    item.style.opacity = "0";
    item.style.transform = "translateY(40px)";
});

const revealExperience = () => {
    experienceItems.forEach(item => {
        if (item.getBoundingClientRect().top < window.innerHeight - 100) {
            item.style.opacity = "1";
            item.style.transform = "translateY(0)";
        }
    });
};

window.addEventListener("scroll", revealExperience);
// EmailJS Init
(function () {
    emailjs.init("KRCuIQFZJUNNAi0C9"); // replace
})();

const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

contactForm.addEventListener("submit", function (e) {
    e.preventDefault();

    formStatus.style.color = "#00e6ff";
    formStatus.innerText = "Sending message...";

    emailjs
        .sendForm(
            "service_ysx6b0v",   // replace
            "template_2qc9mxk",  // replace
            this
        )
        .then(
            () => {
                formStatus.style.color = "#00ffa3";
                formStatus.innerText = "Message sent successfully. I’ll get back to you soon.";
                contactForm.reset();
            },
            () => {
                formStatus.style.color = "#ff6b6b";
                formStatus.innerText = "Failed to send message. Please try again.";
            }
        );
});

// Certifications reveal animation
const certCards = document.querySelectorAll(".cert-card");

certCards.forEach(card => {
    card.style.opacity = "0";
    card.style.transform = "translateY(40px)";
});

const revealCerts = () => {
    certCards.forEach(card => {
        if (card.getBoundingClientRect().top < window.innerHeight - 120) {
            card.style.opacity = "1";
            card.style.transform = "translateY(0)";
        }
    });
};

window.addEventListener("scroll", revealCerts);
document.querySelectorAll('a[download]').forEach(btn => {
  btn.addEventListener('click', () => {
    console.log('Resume downloaded');
  });
});
