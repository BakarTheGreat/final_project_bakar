/* ==========================
   BURGER MENU LOGIC
========================== */

const burger = document.querySelector('.burger');
const nav = document.querySelector('.nav-list');

burger.addEventListener('click', () => {
  nav.classList.toggle('nav-active');
  burger.classList.toggle('toggle');
});


/* ==========================
   EXPLORE TOURS BUTTON
========================== */

const exploreBtn = document.getElementById("exploreTours");

if (exploreBtn) { // სიფრთხილე, რადგან სხვა გვერდებზე button არ არის
  exploreBtn.addEventListener("click", () => {
    window.location.href = "tours.html";
  });
}


/* ==========================
   SCROLLREVEAL ANIMATIONS
========================== */

if (typeof ScrollReveal !== "undefined") {
  ScrollReveal({
    reset: false,
    distance: '60px',
    duration: 1000,
    delay: 150,
    easing: 'ease-in-out'
  });

  // Hero Section
  ScrollReveal().reveal('.hero h1', { origin: 'top' });
  ScrollReveal().reveal('.hero p', { origin: 'bottom', delay: 300 });
  ScrollReveal().reveal('.hero .btn', { origin: 'bottom', delay: 500 });

  // Home Cards (Tours Preview)
  ScrollReveal().reveal('.card', { origin: 'bottom', interval: 200 });

  // Other Sections (Home)
  ScrollReveal().reveal('.section', { origin: 'bottom', interval: 200 });
}
document.getElementById("exploreTours").addEventListener("click", () => {
  window.location.href = "tours.html";
});
const links = document.querySelectorAll(".nav-links a");
const currentPage = window.location.pathname.split("/").pop();

links.forEach(link => {
  if (link.getAttribute("href") === currentPage) {
    link.classList.add("active");
  }
});
