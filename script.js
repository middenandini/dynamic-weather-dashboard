// 1. Your OpenWeatherMap API key
const apiKey = "9765fdd42d30dc87be44fc46a0cb4143";


// 2. Grab HTML elements
const form = document.getElementById("searchForm");
const cityInput = document.getElementById("cityInput");
const currentDiv = document.getElementById("currentWeather");
const forecastDiv = document.getElementById("forecast");

// 3. Handle form submit
form.addEventListener("submit", e => {
  e.preventDefault();
  const city = cityInput.value.trim();
  if (city) getWeather(city);
});

// 4. Fetch current weather + forecast
async function getWeather(city) {
  try {
    const currentURL =
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`;
    const currentRes = await fetch(currentURL);
    const currentData = await currentRes.json();
    displayCurrent(currentData);

    const forecastURL =
      `https://api.openweathermap.org/data/2.5/forecast?q=${city}&units=metric&appid=${apiKey}`;
    const forecastRes = await fetch(forecastURL);
    const forecastData = await forecastRes.json();
    displayForecast(forecastData);
  } catch (err) {
    currentDiv.textContent = "Error fetching weather.";
    forecastDiv.innerHTML = "";
  }
}

// 5. Show current weather
function displayCurrent(data) {
  const icon = data.weather[0].icon;   // 👈 icon code from API
  const iconUrl = `https://openweathermap.org/img/wn/${icon}@2x.png`;

  currentDiv.innerHTML = `
    <h2>${data.name}</h2>
    <img src="${iconUrl}" alt="${data.weather[0].description}">
    <p>${data.weather[0].description}</p>
     <p><strong>${data.main.temp} °C</strong></p>
    <p>Humidity: ${data.main.humidity}%</p>
    <p>Wind: ${data.wind.speed} m/s</p>
    <h3>${Math.round(data.main.temp)} °C</h3>
    <img src="https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png">
  `;
}

// 6. Show 5-day forecast (every 8th item ~ 24h)
function displayForecast(data) {
  forecastDiv.innerHTML = "<h2>5-Day Forecast</h2>";
  const days = data.list.filter((_, i) => i % 8 === 0);
  days.forEach(d => {
    const dayName = new Date(d.dt_txt).toDateString().slice(0, 3);
    forecastDiv.innerHTML += `
      <div class="forecast-day">
        <strong>${dayName}</strong>
        <p>${Math.round(d.main.temp)} °C</p>
        <img src="https://openweathermap.org/img/wn/${d.weather[0].icon}.png">
      </div>
    `;
  });
}
