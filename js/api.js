export const APIkey = "81dad76da146a6922b8ef41f70c5cdb7";

export async function fetchData(url) {
  const res = await fetch(url);
  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.message || "Błąd API");
  }

  return data;
}

export function buildWeatherUrl(lat, lng) {
  const url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lng}&units=metric&lang=pl&appid=${APIkey}`;
  return url;
}

export function buildWeatherUrlbyCity(city) {
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&lang=pl&appid=${APIkey}`;
  return url;
}

export function buildAutocompletionUrl(chars) {
  const url = `https://api.openweathermap.org/geo/1.0/direct?q=${chars}&limit=5&appid=${APIkey}`;

  return url;
}
