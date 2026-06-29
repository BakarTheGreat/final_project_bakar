const cookiesBanner = document.getElementById("cookiesBanner");
const acceptBtn = document.getElementById("acceptCookies");

if (localStorage.getItem("cookiesAccepted")) {
  cookiesBanner.style.display = "none";
}

acceptBtn.addEventListener("click", () => {
  localStorage.setItem("cookiesAccepted", "true");
  cookiesBanner.style.display = "none";
});
