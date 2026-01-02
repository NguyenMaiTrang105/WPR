document.addEventListener("DOMContentLoaded", function () {
  const weatherButton = document.getElementById("btnWeather");
  const cityInput = document.getElementById("city");
  const weatherResult = document.getElementById("weatherResult");
  weatherButton.addEventListener("click", function (e) {
    e.preventDefault();
    const city = cityInput.value.trim();
    if (!city) {
      weatherResult.textContent = "Please enter a city name";
      return;
    }
    weatherAPI(city);
  });
  async function weatherAPI(city) {
    const response = await fetch(
      `http://localhost:3000/weather?city=${encodeURIComponent(city)}`
    );
    const data = await response.json();
    if (!data) {
      weatherResult.textContent = "Weather data not found";
      return;
    }
    weatherResult.innerHTML = `<div>
    <h3>Weather in ${city} </h3>
    <img src = ${data.icon} />
    <p>Temperature: ${data.temperature} </p>
    <p>Description: ${data.description} </p>
    </div>`;
  }
});
