const portfolioEmail = "khanalmanoj2000@gmail.com";

const root = document.documentElement;
const themeToggle = document.getElementById("theme-toggle");
const sunIcon = document.getElementById("sun-icon");
const moonIcon = document.getElementById("moon-icon");

function setTheme(theme) {
const isDark = theme === "dark";
root.classList.toggle("dark", isDark);
sunIcon.classList.toggle("hidden", !isDark);
moonIcon.classList.toggle("hidden", isDark);
localStorage.setItem("portfolio-theme", theme);
}

const savedTheme = localStorage.getItem("portfolio-theme");
const preferredTheme = window.matchMedia("(prefers-color-scheme: dark)").matches
? "dark"
: "light";

setTheme(savedTheme || preferredTheme);

themeToggle.addEventListener("click", () => {
setTheme(root.classList.contains("dark") ? "light" : "dark");
});

const menuToggle = document.getElementById("menu-toggle");
const mobileMenu = document.getElementById("mobile-menu");
const menuIcon = document.getElementById("menu-icon");
const closeIcon = document.getElementById("close-icon");

function closeMobileMenu() {
mobileMenu.classList.add("hidden");
menuIcon.classList.remove("hidden");
closeIcon.classList.add("hidden");
menuToggle.setAttribute("aria-expanded", "false");
}

menuToggle.addEventListener("click", () => {
const isOpen = !mobileMenu.classList.contains("hidden");

mobileMenu.classList.toggle("hidden");
menuIcon.classList.toggle("hidden");
closeIcon.classList.toggle("hidden");
menuToggle.setAttribute("aria-expanded", String(!isOpen));
});

document.querySelectorAll(".mobile-nav-link").forEach((link) => {
link.addEventListener("click", closeMobileMenu);
});

const revealObserver = new IntersectionObserver(
(entries) => {
entries.forEach((entry) => {
if (entry.isIntersecting) {
entry.target.classList.add("visible");
revealObserver.unobserve(entry.target);
}
});
},
{ threshold: 0.14 }
);

document.querySelectorAll(".reveal").forEach((element) => {
revealObserver.observe(element);
});

const sections = document.querySelectorAll("main section[id]");
const navLinks = document.querySelectorAll(".nav-link");

const sectionObserver = new IntersectionObserver(
(entries) => {
entries.forEach((entry) => {
if (!entry.isIntersecting) return;

navLinks.forEach((link) => {
const target = link.getAttribute("href");
link.classList.toggle("active", target === `#${entry.target.id}`);
});
});
},
{
rootMargin: "-35% 0px -55% 0px",
threshold: 0,
}
);

sections.forEach((section) => sectionObserver.observe(section));

const progressBar = document.getElementById("scroll-progress");

window.addEventListener(
"scroll",
() => {
const scrollTop = window.scrollY;
const documentHeight =
document.documentElement.scrollHeight - window.innerHeight;
const progress = documentHeight > 0 ? (scrollTop / documentHeight) * 100 : 0;

progressBar.style.width = `${progress}%`;
},
{ passive: true }
);

document.getElementById("current-year").textContent = new Date().getFullYear();

const contactForm = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");

contactForm.addEventListener("submit", (event) => {
event.preventDefault();

if (portfolioEmail === "your-email@example.com") {
formStatus.textContent =
"Please replace your-email@example.com in script.js with your real email first.";
return;
}

const formData = new FormData(contactForm);
const name = formData.get("name").trim();
const email = formData.get("email").trim();
const subject = formData.get("subject").trim();
const message = formData.get("message").trim();

const emailBody = [
`Name: ${name}`,
`Email: ${email}`,
"",
message,
].join("\n");

const mailtoUrl =
`mailto:${encodeURIComponent(portfolioEmail)}` +
`?subject=${encodeURIComponent(subject)}` +
`&body=${encodeURIComponent(emailBody)}`;

window.location.href = mailtoUrl;
formStatus.textContent = "Opening your email application...";
});