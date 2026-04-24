const header = document.querySelector(".site-header");
const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector(".nav-links");
const navAnchors = document.querySelectorAll(".nav-links a");
const typedTextEl = document.querySelector(".typed-text");
const preloader = document.querySelector(".preloader");

const rotatingRoles = [
  "AI Engineer",
  "Full-Stack Developer",
  "Microsoft Learn Student Ambassador",
  "Builder of Real Things"
];

let roleIndex = 0;
let charIndex = 0;
let deleting = false;

function typeWriterLoop() {
  if (!typedTextEl) return;

  const currentRole = rotatingRoles[roleIndex];

  if (!deleting) {
    typedTextEl.textContent = currentRole.slice(0, charIndex + 1);
    charIndex += 1;

    if (charIndex === currentRole.length) {
      deleting = true;
      setTimeout(typeWriterLoop, 1300);
      return;
    }
    setTimeout(typeWriterLoop, 85);
    return;
  }

  typedTextEl.textContent = currentRole.slice(0, charIndex - 1);
  charIndex -= 1;

  if (charIndex === 0) {
    deleting = false;
    roleIndex = (roleIndex + 1) % rotatingRoles.length;
    setTimeout(typeWriterLoop, 260);
    return;
  }
  setTimeout(typeWriterLoop, 45);
}

function handleHeaderOnScroll() {
  if (!header) return;
  if (window.scrollY > 24) {
    header.classList.add("scrolled");
  } else {
    header.classList.remove("scrolled");
  }
}

function initRevealAnimation() {
  const revealItems = document.querySelectorAll(".reveal");
  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.18, rootMargin: "0px 0px -40px 0px" }
  );

  revealItems.forEach((item) => observer.observe(item));
}

function closeMobileMenu() {
  if (!navToggle || !navLinks) return;
  navLinks.classList.remove("open");
  navToggle.setAttribute("aria-expanded", "false");
}

if (navToggle && navLinks) {
  navToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });
}

navAnchors.forEach((anchor) => {
  anchor.addEventListener("click", () => {
    closeMobileMenu();
  });
});

window.addEventListener("scroll", handleHeaderOnScroll);
window.addEventListener("resize", () => {
  if (window.innerWidth > 760) {
    closeMobileMenu();
  }
});

handleHeaderOnScroll();
initRevealAnimation();
typeWriterLoop();

if (preloader) {
  document.body.classList.add("preload-lock");
  window.addEventListener("load", () => {
    setTimeout(() => {
      preloader.classList.add("hidden");
      document.body.classList.remove("preload-lock");
    }, 1050);
  });
}
