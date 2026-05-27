const form = document.querySelector('#search-form');
const messageEl = document.querySelector('#message');
const weatherCard = document.querySelector('#weather-card');
const cityNameEl = document.querySelector('#city-name');
const descriptionEl = document.querySelector('#weather-description');
const temperatureEl = document.querySelector('#temperature');
const feelsLikeEl = document.querySelector('#feels-like');
const humidityEl = document.querySelector('#humidity');
const windSpeedEl = document.querySelector('#wind-speed');
const coordinatesEl = document.querySelector('#coordinates');

const WEATHER_URL = 'https://wttr.in';

form.addEventListener('submit', async event => {
  event.preventDefault();
  const input = document.querySelector('#city-input');
  const city = input.value.trim();

  if (!city) {
    showMessage('Please enter a city name.');
    return;
  }

  clearMessage();
  toggleLoading(true);

  try {
    const weather = await fetchWeather(city);
    renderWeather(city, weather);
  } catch (error) {
    showMessage(error.message || 'Failed to retrieve weather.');
    weatherCard.classList.add('hidden');
  } finally {
    toggleLoading(false);
  }
});

async function fetchWeather(city) {
  const url = `${WEATHER_URL}/${encodeURIComponent(city)}?format=j1`;
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error('Weather service returned an error. Please try again later.');
  }

  const data = await response.json();

  if (!data.current_condition || data.current_condition.length === 0) {
    throw new Error('Weather data is unavailable for that city.');
  }

  return data;
}

function renderWeather(city, data) {
  const condition = data.current_condition[0];
  const weatherDesc = condition.weatherDesc?.[0]?.value || 'Current conditions';

  cityNameEl.textContent = city;
  descriptionEl.textContent = weatherDesc;
  temperatureEl.textContent = `${condition.temp_C}°C`;
  feelsLikeEl.textContent = `${condition.FeelsLikeC}°C`;
  humidityEl.textContent = `${condition.humidity}%`;
  windSpeedEl.textContent = `${condition.windspeedKmph} km/h`;
  coordinatesEl.textContent = `Local observation time ${condition.observation_time}`;

  weatherCard.classList.remove('hidden');
}

function showMessage(text) {
  messageEl.textContent = text;
}

function clearMessage() {
  messageEl.textContent = '';
}

function toggleLoading(isLoading) {
  const button = form.querySelector('button');
  button.textContent = isLoading ? 'Loading…' : 'Search';
  button.disabled = isLoading;
}
