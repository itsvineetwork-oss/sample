document.addEventListener("DOMContentLoaded", () => {
  // 1. Dynamic Footer Year
  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // 2. Dark / Light Theme Toggle
  const themeToggle = document.getElementById("themeToggle");
  const savedTheme = localStorage.getItem("theme");

  if (savedTheme === "dark") {
    document.documentElement.setAttribute("data-theme", "dark");
  }

  themeToggle?.addEventListener("click", () => {
    const isDark = document.documentElement.getAttribute("data-theme") === "dark";
    if (isDark) {
      document.documentElement.removeAttribute("data-theme");
      localStorage.setItem("theme", "light");
    } else {
      document.documentElement.setAttribute("data-theme", "dark");
      localStorage.setItem("theme", "dark");
    }
  });

  // 3. Mobile Menu Toggle
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");

  menuToggle?.addEventListener("click", () => {
    navLinks?.classList.toggle("active");
  });

  // 4. Interactive Counter Demo
  let count = 0;
  const counterValue = document.getElementById("counterValue");
  const incrementBtn = document.getElementById("incrementBtn");
  const decrementBtn = document.getElementById("decrementBtn");
  const resetBtn = document.getElementById("resetBtn");

  const updateCounter = () => {
    if (counterValue) counterValue.textContent = count;
  };

  incrementBtn?.addEventListener("click", () => {
    count++;
    updateCounter();
  });

  decrementBtn?.addEventListener("click", () => {
    count--;
    updateCounter();
  });

  resetBtn?.addEventListener("click", () => {
    count = 0;
    updateCounter();
  });

  // 5. Contact Form Submission Handler
  const contactForm = document.getElementById("contactForm");
  const formFeedback = document.getElementById("formFeedback");

  contactForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("name").value.trim();
    if (formFeedback) {
      formFeedback.textContent = `Thanks, ${name}! Your message has been received.`;
    }
    contactForm.reset();
  });
});
