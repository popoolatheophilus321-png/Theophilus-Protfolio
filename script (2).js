// Mobile menu
const menuBtn = document.querySelector(".menu-btn");
const nav = document.querySelector(".nav");

menuBtn.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", open);
});

nav.querySelectorAll("a").forEach(link =>
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuBtn.setAttribute("aria-expanded", false);
  })
);

// Project filter
const filters = document.querySelectorAll(".filter");
const cards = document.querySelectorAll(".card");

filters.forEach(button =>
  button.addEventListener("click", () => {
    filters.forEach(b => b.classList.remove("active"));
    button.classList.add("active");
    const choice = button.dataset.filter;
    cards.forEach(card =>
      card.classList.toggle("hide", choice !== "all" && card.dataset.category !== choice)
    );
  })
);

// Project popup
const modal = document.getElementById("modal");

function openProject(card) {
  document.getElementById("modal-title").textContent = card.querySelector("h3").textContent;
  document.getElementById("modal-info").textContent = card.dataset.info;
  modal.showModal();
}

cards.forEach(card => {
  card.addEventListener("click", () => openProject(card));
  card.addEventListener("keydown", e => {
    if (e.key === "Enter") {
      e.preventDefault();
      openProject(card);
    }
  });
});

document.getElementById("modal-close").addEventListener("click", () => modal.close());

// Contact form: opens the visitor's email app with the message filled in
document.getElementById("contact-form").addEventListener("submit", e => {
  e.preventDefault();
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();
  const subject = encodeURIComponent(`Portfolio enquiry from ${name}`);
  const body = encodeURIComponent(`${message}\n\nFrom: ${name} (${email})`);

  window.location.href = `mailto:popoolatheophilus15@gmail.com?subject=${subject}&body=${body}`;
  document.getElementById("form-status").textContent = "Your email app should open. Press send there.";
});

// Scroll animation
if ("IntersectionObserver" in window) {
  document.documentElement.classList.add("js");
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });
  document.querySelectorAll(".reveal").forEach(el => observer.observe(el));
}

// Footer year
document.getElementById("year").textContent = new Date().getFullYear();
