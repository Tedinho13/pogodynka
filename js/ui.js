const results = document.querySelector(".results");
const loader = document.querySelector(".loader");
const form = document.querySelector(".form");
const autocompletionBox = document.querySelector(".autocompletion-box");

import images from "./images.js";

export const renderWeatherData = (data) => {
  const sunriseTime = new Date(data.sys.sunrise * 1000).toLocaleTimeString();
  const sunsetTime = new Date(data.sys.sunset * 1000).toLocaleTimeString();

  const windSpeedKmh = (data.wind.speed * 3.6).toFixed(1);

  const icon = data.weather[0].icon;

  results.innerHTML = `
    <div class="weather__icon-box"><img class="weather-icon" src="https://openweathermap.org/img/wn/${icon}@2x.png" alt="Ikona pogody" /></div>
        <h1 class="results__city">${data.name}</h1>
        <p class="results__temp">${data.main.temp.toFixed() + "&deg;"}C</p>
        <p class="results__desc">${data.weather[0].description}</p>

        <div class="results__table">
            <p class="result__cell results__feels-like">Odczuwalna: <span class="feels-like">${data.main.feels_like.toFixed(1) + "&deg;"}C</span></p>
            <p class="result__cell results__humidity">Wilgotność: <span class="humidity">${data.main.humidity + "%"}</span></p>
            <p class="result__cell results__pressure">Ciśnienie: <span class="pressure">${data.main.pressure + "hPa"}</span></p>
            <p class="result__cell results__temp-max">Temp. max: <span class="temp-max">${data.main.temp_max + "&deg;C"}</span></p>

            <p class="result__cell results__sunrise">Wschód Słońca: <span class="sunrise">${sunriseTime.slice(0, -3)}</span></p>
            <p class="result__cell results__sunset">Zachód Słońca: <span class="sunset">${sunsetTime.slice(0, -3)}</span></p>
            <p class="result__cell results__wind">Wiatr: <span class="wind-speed">${windSpeedKmh + "km/h"}</span></p>
            <p class="result__cell results__temp-min">Temp. min: <span class="temp-min">${data.main.temp_min + "&deg;C"}</span></p>
            
        </div>
  `;
};

export const backgroundChange = (data) => {
  const weather = data.weather[0]?.main || "Clouds";
  const orientation = window.innerWidth <= 1023 ? "vertical" : "land";

  document.body.style.backgroundImage = `url("${images[weather][orientation]}")`;
};

export function showError(err) {
  console.error(err);

  results.innerHTML = `
    <p class="error-message">
      ${err.message || "Coś poszło nie tak"}
    </p>
  `;
}

export function handleAutocompletion(data) {
  autocompletionBox.innerHTML =
    data.length ?
      data
        .map((place) => {
          return `<li data-city="${place.name}" class="list__item">${place.name}, ${place.country}</li>`;
        })
        .join("")
    : "";
}
