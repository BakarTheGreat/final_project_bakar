const form = document.getElementById("registerForm");
const password = document.getElementById("password");
const toggle = document.getElementById("toggle");

toggle.addEventListener("click", () => {
  password.type = password.type === "password" ? "text" : "password";
});

form.addEventListener("submit", e => {
  e.preventDefault();

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailRegex.test(email.value)) {
    alert("Invalid email");
    return;
  }

  if (password.value.length < 6) {
    alert("Password too short");
    return;
  }

  alert("Form submitted successfully");
});
