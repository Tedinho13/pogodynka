import {
  APIkey,
  buildWeatherUrlbyCity,
  fetchData,
  buildWeatherUrl,
  buildAutocompletionUrl,
} from "./api.js";

import state from "./state.js";
import {
  renderWeatherData,
  backgroundChange,
  showError,
  handleAutocompletion,
} from "./ui.js";

const input = document.querySelector(".form__input");
const form = document.querySelector(".form");
const loader = document.querySelector(".loader");
const autocompletionBox = document.querySelector(".autocompletion-box");

const updateInput = (e) => {
  const item = e.target.closest(".list__item");

  if (!item) return;

  input.value = item.dataset.city;

  autocompletionBox.classList.remove("active");
};

async function fetchAutocomplete(chars) {
  clearTimeout(state.intervalID);
  state.intervalID = setTimeout(async () => {
    const url = buildAutocompletionUrl(chars);
    const data = await fetchData(url);
    handleAutocompletion(data);
  }, 300);
}

const showAutocompletion = () => {
  try {
    const chars = input.value.trim();

    chars ?
      autocompletionBox.classList.add("active")
    : autocompletionBox.classList.remove("active");

    if (!chars) return;
    fetchAutocomplete(chars);
  } catch (err) {
    showError(err);
  }
};

function searchLocation(e) {
  e.preventDefault();

  try {
    const city = input.value.trim();

    if (!city) {
      throw new Error("Podaj miasto");
    }

    const url = buildWeatherUrlbyCity(city);

    handleWeather(url);

    input.value = "";
  } catch (err) {
    showError(err);
  }
}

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

async function handleWeather(url) {
  try {
    const data = await fetchData(url);

    if (Number(data.cod) !== 200) throw new Error(data.message);
    state.data = data;
    loader.classList.add("hidden");
    renderWeatherData(state.data);
    backgroundChange(data);
  } catch (err) {
    showError(err);
  }
}

async function controlFunction() {
  try {
    const { latitude, longitude } = await getCurrentLocation();

    const url = await buildWeatherUrl(latitude, longitude);

    handleWeather(url);
  } catch (err) {
    showError(err);
    loader.classList.add("hidden");
  }
}

controlFunction();

window.addEventListener("resize", () => backgroundChange(state.data));
form.addEventListener("submit", searchLocation);
input.addEventListener("input", showAutocompletion);
autocompletionBox.addEventListener("click", updateInput);
