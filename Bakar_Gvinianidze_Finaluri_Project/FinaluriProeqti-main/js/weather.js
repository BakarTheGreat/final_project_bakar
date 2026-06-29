const apiKey = "0e1d90ea1729527d95fc02e46270f354"; // 🔴 

const input = document.getElementById("cityInput");
const button = document.getElementById("getWeather");
const result = document.getElementById("weatherResult");

button.addEventListener("click", getWeather);

async function getWeather() {
  const city = input.value.trim();

  if (!city) {
    result.innerHTML = "<p>Please enter a city name.</p>";
    return;
  }

  result.innerHTML = "<p>Loading...</p>";

  try {
    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(
        city
      )}&units=metric&appid=${apiKey}`
    );

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "something went wrong");
    }

    displayWeather(data);

  } catch (error) {
    result.innerHTML = `<p style="color:red;">${error.message}</p>`;
  }
}


function displayWeather(data) {
  const { name } = data;
  const { temp, humidity } = data.main;
  const { description } = data.weather[0];
  const { speed } = data.wind;

  result.innerHTML = `
    <div class="weather-card">
      <h3>${name}</h3>
      <p>🌡 Temperature: ${temp}°C</p>
      <p>💧 Humidity: ${humidity}%</p>
      <p>🌬 Wind: ${speed} m/s</p>
      <p>☁ Condition: ${description}</p>
    </div>
  `;
}
