const navLinks = Array.from(document.querySelectorAll(".nav-link"));
const sections = Array.from(document.querySelectorAll("main section[id]"));
const menuToggle = document.querySelector(".menu-toggle");
const menu = document.querySelector(".main-nav");

menuToggle?.addEventListener("click", () => {
  const isOpen = menu.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const id = entry.target.getAttribute("id");
      navLinks.forEach((link) => {
        link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
      });
    });
  },
  {
    rootMargin: "-40% 0px -48% 0px",
    threshold: 0.01,
  }
);

sections.forEach((section) => observer.observe(section));
navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    menu?.classList.remove("open");
    menuToggle?.setAttribute("aria-expanded", "false");
  });
});

document.querySelector(".contact-form")?.addEventListener("submit", (event) => {
  event.preventDefault();
  const button = event.target.querySelector("button");
  const original = button.textContent;
  button.textContent = "Message Sent";
  button.disabled = true;

  setTimeout(() => {
    event.target.reset();
    button.textContent = original;
    button.disabled = false;
  }, 1200);
});
