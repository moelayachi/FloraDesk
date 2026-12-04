import { weatherByCity } from "../weather/weatherApi.js";

const weatherForm = document.getElementById("weather-form");
const citySelection = document.getElementById("city-select");
const weatherLoader = document.getElementById("weather-loader");
const weatherError = document.getElementById("weather-error");
const weatherResult = document.getElementById("weather-result");

const weatherCity = document.getElementById("weather-city");
const weatherTemperature = document.getElementById("weather-temp");
const weatherWind = document.getElementById("weather-wind");
const weatherAdvice = document.getElementById("weather-advice");

weatherForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  const city = citySelection.value;

  if (city === "") {
    weatherError.textContent = "Enter une ville s'il vous plait";
    weatherError.classList.remove("hidden");
    return;
  }
   weatherLoader.classList.remove("hidden")
   weatherError.classList.add("hidden")
   weatherResult.classList.add("hidden")

   try {
    const results = await weatherByCity(city);
    if (results.precipitation > 0) {
      weatherAdvice.textContent = "reducing outdoor watering";
    } else if (results.temperature_2m >= 30) {
      weatherAdvice.textContent = "monitor plant hydration";
    } else {
      weatherAdvice.textContent = "normal care";
    }
    weatherCity.textContent = city;
    weatherTemperature.textContent = `${results.temperature_2m} °C`;
    weatherWind.textContent = `${results.wind_speed_10m} km/h | ${results.precipitation} mm`;
    weatherResult.classList.remove("hidden");
  } catch (error) {
    weatherError.textContent = error.message;
    weatherError.classList.remove("hidden");
  } finally {
    weatherLoader.classList.add("hidden");
  }
});

