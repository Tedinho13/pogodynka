import APIkey from "./api.js";
import images from "./images.js";

const results = document.querySelector(".results");
const loader = document.querySelector(".loader");
const form = document.querySelector(".form");
const input = document.querySelector(".form__input");

let weather = "Clouds";

function searchLocation(e) {
  e.preventDefault();

  try {
    const city = input.value;

    if (!city) {
      throw new Error("Podaj miasto");
    }

    const url = `
      https://api.openweathermap.org/data/2.5/weather?
      q=${city}&units=metric&lang=pl&appid=${APIkey}
    `;

    handleWeather(url);

    input.value = "";
  } catch (err) {
    showError(err);
  }
}

const resizeBackgroundChange = () => {
  const orientation = window.innerWidth <= 1023 ? "vertical" : "land";

  document.body.style.backgroundImage = `url("${images[weather][orientation] || images["Clouds"][orientation]}")`;
  console.log(images[weather]);
};

const changeBackground = (data) => {
  weather = data.weather[0].main;
  console.log(weather);

  resizeBackgroundChange();
};

const renderWeatherData = (data) => {
  const sunriseTime = new Date(data.sys.sunrise * 1000).toLocaleTimeString();
  const sunsetTime = new Date(data.sys.sunset * 1000).toLocaleTimeString();

  const windSpeedKmh = (data.wind.speed * 3.6).toFixed(1);

  const icon = data.weather[0].icon;

  results.innerHTML = `
    <div class="weather__icon-box"><img class="weather-icon" src="https://openweathermap.org/img/wn/${icon}@2x.png" alt="Ikona pogody" /></div>
        <h1 class="results__city">${data.name}</h1>
        <p class="results__temp">${data.main.temp.toFixed() + "&deg;"}C</p>
        <p class="results__desc">${data.weather[0].description}</h1>

        <div class="results__table">
            <p class="result__cell results__feels-like">Odczuwalna: <span class="feels-like">${data.main.feels_like.toFixed(1)}</span></p>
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

const getCurrentLocation = () => {
  if (!navigator.geolocation) {
    console.log("Geolokalizacja nie jest obsługiwana.");
    return;
  }

  return new Promise((resolve, reject) => {
    const userLocation = navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        resolve({ latitude, longitude });
      },
      reject,
    );
  });
};

function showError(err) {
  console.error(err);

  results.innerHTML = `
    <p class="error-message">
      ${err.message || "Coś poszło nie tak"}
    </p>
  `;
}

async function fetchWeather(url) {
  const res = await fetch(url);
  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.message || "Błąd API");
  }

  return data;
}

async function handleWeather(url) {
  try {
    const data = await fetchWeather(url);

    if (!data.cod !== 200) throw new Error(data.message);
    renderWeatherData(data);
    changeBackground(data);
  } catch (err) {
    showError(err);
  }
}

async function controlFunction() {
  try {
    const { latitude, longitude } = await getCurrentLocation();

    const url = `
      https://api.openweathermap.org/data/2.5/weather?
      lat=${latitude}&lon=${longitude}&units=metric&lang=pl&appid=${APIkey}
    `;

    await handleWeather(url);
  } catch (err) {
    showError(err);
  }
}

controlFunction();

window.addEventListener("resize", resizeBackgroundChange);
form.addEventListener("submit", searchLocation);
