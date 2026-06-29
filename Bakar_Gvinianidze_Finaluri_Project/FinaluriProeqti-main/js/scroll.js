ScrollReveal({
  reset: false,
  distance: '60px',
  duration: 1000,
  delay: 150,
  easing: 'ease-in-out'
});

/* ================= GLOBAL ================= */

ScrollReveal().reveal('section', {
  origin: 'bottom',
  interval: 200
});

/* ================= HEADER ================= */

ScrollReveal().reveal('.logo', {
  origin: 'left'
});

ScrollReveal().reveal('.nav-list li', {
  origin: 'top',
  interval: 100
});

/* ================= HERO ================= */

ScrollReveal().reveal('.hero h1', {
  origin: 'top'
});

ScrollReveal().reveal('.hero p', {
  origin: 'bottom',
  delay: 300
});

ScrollReveal().reveal('.hero .btn', {
  origin: 'bottom',
  delay: 500
});

/* ================= CARDS ================= */

ScrollReveal().reveal('.card', {
  origin: 'bottom',
  interval: 200
});

/* ================= WEATHER ================= */

ScrollReveal().reveal('.weather-card', {
  origin: 'zoom',
  scale: 0.9
});

/* ================= FORMS ================= */

ScrollReveal().reveal('form', {
  origin: 'bottom'
});

/* ================= FOOTER ================= */

ScrollReveal().reveal('.footer', {
  origin: 'top'
});
