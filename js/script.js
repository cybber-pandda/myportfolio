// ========================
// GLOBAL ELEMENTS
// ========================
const body = document.body;
const toggleBtn = document.getElementById("theme-toggle");
const contactForm = document.getElementById("contact-form");
const formMessage = document.getElementById("form-message");
const sections = document.querySelectorAll("section");
const heroImage = document.getElementById("profile-img");
const aboutImage = document.getElementById("about-profile-img");
const navLinks = document.querySelector(".nav-links");
const hamburger = document.createElement("button");


hamburger.className = "nav-hamburger";
hamburger.innerHTML = "☰"; // hamburger icon
document.querySelector(".nav-actions").prepend(hamburger);

hamburger.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

// ------------------------
// SECTION BACKGROUNDS
// ------------------------
const bgColorsLight = {
  "hero": "#f5f5f5",
  "about": "#e0f7fa",
  "education": "#fff3e0",
  "skills": "#f3e5f5",
  "projects": "#e8f5e9",
  "contact": "#fff8e1"
};

const bgColorsDark = {
  "hero": "#121212",
  "about": "#1e1e1e",
  "education": "#222222",
  "skills": "#1c1c1c",
  "projects": "#181818",
  "contact": "#101010"
};

// ========================
// THEME TOGGLE
// ========================

// Load saved theme
const savedTheme = localStorage.getItem("theme");
if (savedTheme) {
  body.setAttribute("data-theme", savedTheme);
  toggleBtn.textContent = savedTheme === "dark" ? "☀️" : "🌙";
  updateAllProfileImages();
  updateBackground();
}

// Toggle theme
toggleBtn.addEventListener("click", () => {
  const currentTheme = body.getAttribute("data-theme");
  const newTheme = currentTheme === "dark" ? "light" : "dark";

  body.setAttribute("data-theme", newTheme);
  localStorage.setItem("theme", newTheme);
  toggleBtn.textContent = newTheme === "dark" ? "☀️" : "🌙";

  updateAllProfileImages();
  updateBackground();
});

// ========================
// PROFILE IMAGE UPDATE
// ========================

function updateProfileImage(img, isHover = false) {
  const theme = body.getAttribute("data-theme");

  if (img.id === "profile-img") {
    // Hero image hover works
    img.src =
      theme === "dark"
        ? isHover
          ? img.dataset.darkHover
          : img.dataset.dark
        : isHover
        ? img.dataset.lightHover
        : img.dataset.light;
  } else {
    // About image: no hover
    img.src = theme === "dark" ? img.dataset.dark : img.dataset.light;
  }
}

function updateAllProfileImages() {
  updateProfileImage(heroImage);
  updateProfileImage(aboutImage);
  updateEducationImages(); // ✅ ADD THIS
}

// ========================
// EDUCATION IMAGE UPDATE
// ========================

function updateEducationImages() {
  const images = document.querySelectorAll(".education-image img");
  const theme = body.getAttribute("data-theme");

  images.forEach(img => {
    const lightSrc = img.dataset.light;
    const darkSrc = img.dataset.dark;

    if (!lightSrc || !darkSrc) return;

    img.src = theme === "dark" ? darkSrc : lightSrc;
  });
}

// Hero image hover events
heroImage.addEventListener("mouseenter", () => updateProfileImage(heroImage, true));
heroImage.addEventListener("mouseleave", () => updateProfileImage(heroImage, false));

// Initial load
updateAllProfileImages();

// ========================
// CONTACT FORM SUBMISSION (EmailJS)
// ========================

contactForm.addEventListener("submit", function(e) {
  e.preventDefault();
  const btn = contactForm.querySelector("button[type='submit']");
  btn.disabled = true;
  btn.textContent = "Sending...";

  emailjs.sendForm("service_wpmjgni", "template_y2n040m", this)
    .then(() => {
      formMessage.textContent = "Message sent successfully! ✅";
      formMessage.style.color = "green";
      contactForm.reset();
    })
    .catch((error) => {
      formMessage.textContent = "Oops! Something went wrong. ❌";
      formMessage.style.color = "red";
      console.error("EmailJS error:", error);
    })
    .finally(() => {
      btn.disabled = false;
      btn.textContent = "Send";
    });
});

// ========================
// SCROLL BACKGROUND
// ========================

function updateBackground() {
  const scrollPos = window.scrollY + window.innerHeight / 3;
  const theme = body.getAttribute("data-theme");

  sections.forEach(sec => {
    const id = sec.getAttribute("id") || "hero";
    if (scrollPos >= sec.offsetTop && scrollPos < sec.offsetTop + sec.offsetHeight) {
      const bgColor = theme === "dark" ? bgColorsDark[id] : bgColorsLight[id];
      body.style.setProperty('--bg-color', bgColor);
    }
  });
}

window.addEventListener("scroll", updateBackground);
updateBackground();

// ========================
// OBSERVER (Optional: update images if theme changes elsewhere)
// ========================

const observer = new MutationObserver(updateAllProfileImages);
observer.observe(body, { attributes: true, attributeFilter: ["data-theme"] });


// Animate sections on scroll
const scrollObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("active"); // add animation class
        // scrollObserver.unobserve(entry.target); // optional: animate once
      }
    });
  },
  {
    threshold: 0.2
  }
);

const animatedSections = document.querySelectorAll(".animate");
animatedSections.forEach(section => scrollObserver.observe(section));
