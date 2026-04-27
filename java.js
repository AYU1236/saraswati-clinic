// ── AOS ──
AOS.init({ duration: 900, easing: "ease-out-cubic", once: true });

// ── THEME ──
const body = document.body;
const themeToggle = document.getElementById("theme-toggle");
const themeToggleMobile = document.getElementById("theme-toggle-mobile");

const savedTheme = localStorage.getItem("theme");
if (savedTheme === "light") body.classList.add("light-mode");

function toggleTheme() {
  body.classList.toggle("light-mode");
  const isLight = body.classList.contains("light-mode");
  localStorage.setItem("theme", isLight ? "light" : "dark");
  updateThemeButton();
}

function updateThemeButton() {
  const isLight = body.classList.contains("light-mode");
  if (themeToggle) {
    themeToggle.textContent = isLight ? "Dark" : "Light";
    themeToggle.setAttribute(
      "aria-label",
      isLight ? "Switch to dark theme" : "Switch to light theme",
    );
  }
  if (themeToggleMobile) {
    themeToggleMobile.textContent = isLight ? "☀️ लाइट मोड" : "🌙 डार्क मोड";
  }
}

if (themeToggle) themeToggle.addEventListener("click", toggleTheme);
if (themeToggleMobile) themeToggleMobile.addEventListener("click", toggleTheme);
updateThemeButton();

// ── HAMBURGER / DRAWER ──
const hamburger = document.getElementById("hamburger");
const drawer = document.getElementById("mobile-drawer");
const overlay = document.getElementById("drawer-overlay");

function openDrawer() {
  hamburger.classList.add("open");
  drawer.classList.add("open");
  overlay.classList.add("show");
  hamburger.setAttribute("aria-expanded", "true");
  drawer.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeDrawer() {
  hamburger.classList.remove("open");
  drawer.classList.remove("open");
  overlay.classList.remove("show");
  hamburger.setAttribute("aria-expanded", "false");
  drawer.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

hamburger.addEventListener("click", () => {
  drawer.classList.contains("open") ? closeDrawer() : openDrawer();
});

overlay.addEventListener("click", closeDrawer);

// Close drawer when a link is clicked
document.querySelectorAll("[data-close]").forEach((link) => {
  link.addEventListener("click", closeDrawer);
});

// Close drawer on Escape key
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeDrawer();
});

// ── ACTIVE NAV ON SCROLL ──
const sections = document.querySelectorAll("section[id], .home");
const navLinks = document.querySelectorAll(".nav-link, .drawer-link");

const sectionMap = {
  home: "#",
  about: "#about",
  services: "#services",
  contact: "#contact",
  map: "#contact",
};

function setActiveLink(href) {
  navLinks.forEach((link) => {
    const linkHref = link.getAttribute("href");
    if (linkHref === href || (href === "#" && linkHref === "#")) {
      link.classList.add("active-link");
    } else {
      link.classList.remove("active-link");
    }
  });
}

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const id = entry.target.id || "home";
        const href = sectionMap[id] || "#" + id;
        setActiveLink(href);
      }
    });
  },
  { threshold: 0.35 },
);

document.querySelectorAll("section").forEach((sec) => observer.observe(sec));

// ── SCROLL TO TOP ──
const scrollTopBtn = document.getElementById("scroll-top");

window.addEventListener(
  "scroll",
  () => {
    if (window.scrollY > 400) {
      scrollTopBtn.classList.add("visible");
    } else {
      scrollTopBtn.classList.remove("visible");
    }
  },
  { passive: true },
);

scrollTopBtn.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// ── SMOOTH SCROLL for anchor links ──
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });
});

// ── RESIZE: close drawer if switching to desktop ──
window.addEventListener("resize", () => {
  if (window.innerWidth > 768) closeDrawer();
});
