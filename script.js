
// LOCALBOOST — INTERACTIVE EXPERIENCE

// 1. Custom cursor glow
const glow = document.querySelector(".cursor-glow");

window.addEventListener("mousemove", (e) => {
  if (!glow) return;

  glow.style.left = `${e.clientX}px`;
  glow.style.top = `${e.clientY}px`;
});

// 2. 3D hero object movement
const heroVisual = document.querySelector("#heroVisual");
const mainObject = document.querySelector("#mainObject");

if (heroVisual && mainObject) {
  heroVisual.addEventListener("mousemove", (e) => {
    const rect = heroVisual.getBoundingClientRect();

    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;

    mainObject.style.animation = "none";
    mainObject.style.transform =
      `rotateY(${x * 28}deg) rotateX(${-y * 28}deg) translateZ(25px)`;
  });

  heroVisual.addEventListener("mouseleave", () => {
    mainObject.style.transform = "";
    mainObject.style.animation = "float 6s ease-in-out infinite";
  });
}

// 3. 3D tilt cards
document.querySelectorAll(".tilt-card").forEach((card) => {
  card.addEventListener("mousemove", (e) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const rect = card.getBoundingClientRect();

    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;

    const rotateY = (x - 0.5) * 12;
    const rotateX = (0.5 - y) * 12;

    card.style.transform =
      `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-5px)`;
  });

  card.addEventListener("mouseleave", () => {
    card.style.transform =
      "perspective(900px) rotateX(0deg) rotateY(0deg)";
  });
});

// 4. Scroll reveal animation
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll(".reveal").forEach((element) => {
  observer.observe(element);
});

// 5. Mobile navigation
const menuToggle = document.querySelector("#menuToggle");
const navLinks = document.querySelector("#navLinks");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("active");
    });
  });
}

// 6. Close menu on Escape
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && navLinks) {
    navLinks.classList.remove("active");
  }
});

const contactForm = document.querySelector("#contactForm");

if (contactForm) {
  contactForm.addEventListener("submit", function(e) {
    e.preventDefault();

    const data = new FormData(contactForm);

    const name = data.get("name");
    const business = data.get("business");
    const email = data.get("email");
    const service = data.get("service");
    const message = data.get("message");

    const subject = encodeURIComponent(
      `New LocalBoost Inquiry - ${service}`
    );

    const body = encodeURIComponent(
      `Name: ${name}\n` +
      `Business: ${business}\n` +
      `Email: ${email}\n` +
      `Service: ${service}\n\n` +
      `Project Details:\n${message}`
    );

    window.location.href =
      `mailto:samikshac188@gmail.com?subject=${subject}&body=${body}`;
  });
}
