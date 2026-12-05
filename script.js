// ===== Settings: change these =====
const MY_EMAIL = "youremail@example.com";
// Optional: create a free form at formspree.io and paste its URL here
const FORM_URL = "";

// Mobile menu
const nav = document.getElementById("nav");
const menuBtn = document.getElementById("menuBtn");

menuBtn.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", open);
});

nav.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuBtn.setAttribute("aria-expanded", false);
  });
});

// Dark / light theme
const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", () => {
  const light = document.body.classList.toggle("light");
  themeBtn.innerHTML = light
    ? '<i class="fa-solid fa-moon"></i>'
    : '<i class="fa-solid fa-sun"></i>';
});

// Typing effect
const roles = ["Web Developer", "Designer", "Problem Solver"];
const typing = document.getElementById("typing");
let roleIndex = 0;
let charIndex = 0;
let deleting = false;

function type() {
  const word = roles[roleIndex];
  charIndex += deleting ? -1 : 1;
  typing.textContent = word.slice(0, charIndex);

  let delay = deleting ? 50 : 100;

  if (!deleting && charIndex === word.length) {
    deleting = true;
    delay = 1500;
  } else if (deleting && charIndex === 0) {
    deleting = false;
    roleIndex = (roleIndex + 1) % roles.length;
    delay = 300;
  }
  setTimeout(type, delay);
}
type();

// Show elements while scrolling
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.remove("hidden");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll(".reveal").forEach(el => {
    el.classList.add("hidden");
    observer.observe(el);
  });
}

// Contact form
const form = document.getElementById("contactForm");
const statusText = document.getElementById("status");

form.addEventListener("submit", async event => {
  event.preventDefault();
  const data = new FormData(form);

  // Without a form service, open the visitor's email app
  if (!FORM_URL) {
    const subject = encodeURIComponent("Portfolio message from " + data.get("name"));
    const body = encodeURIComponent(data.get("message") + "\n\nReply to: " + data.get("email"));
    window.location.href = `mailto:${MY_EMAIL}?subject=${subject}&body=${body}`;
    statusText.textContent = "Opening your email app...";
    return;
  }

  statusText.textContent = "Sending...";
  try {
    const response = await fetch(FORM_URL, {
      method: "POST",
      body: data,
      headers: { Accept: "application/json" }
    });
    if (!response.ok) throw new Error("Request failed");
    statusText.textContent = "Thank you! Your message has been sent.";
    form.reset();
  } catch (error) {
    statusText.textContent = "Sorry, something went wrong. Please try again.";
  }
});

// Current year in footer
document.getElementById("year").textContent = new Date().getFullYear();
