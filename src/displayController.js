import AppController from './appController';
import img from './assets/weatherIcon.svg';

function DisplayController() {
  // --------------------------------------------------
  // DOM ELEMENTS
  // --------------------------------------------------

  const input = document.querySelector('input');
  const searchButton = document.querySelector('#search-form > button');
  const main = document.querySelector('main');
  const logo = document.querySelector('img');
  const toggle = document.querySelector('#temperature-toggle');
  const errorModal = document.querySelector('#error-modal');
  const closeErrorModalButton = document.querySelector('#close-error-modal');

  // Set the weather app logo
  logo.src = img;

  // --------------------------------------------------
  // APPLICATION STATE
  // --------------------------------------------------

  let data = null;
  let appController = null;
  let cityName = '';

  // Fahrenheit is the default temperature unit
  let unit = 'Fahrenheit';

  // --------------------------------------------------
  // TEMPERATURE CONVERSION
  // --------------------------------------------------

  // Convert Celsius to Fahrenheit and round to one decimal place
  function celsiusToFahrenheit(celsius) {
    return Number(((celsius * 9) / 5 + 32).toFixed(1));
  }

  // Convert Fahrenheit to Celsius and round to one decimal place
  function fahrenheitToCelsius(fahrenheit) {
    return Number((((fahrenheit - 32) * 5) / 9).toFixed(1));
  }

  // --------------------------------------------------
  // TEMPERATURE FORMATTING
  // --------------------------------------------------

  // Convert all currently displayed temperatures
  // whenever the user changes the temperature unit.
  function formatTemperature() {
    const temperatureFields = document.querySelectorAll(
      '.forecast-temperature, #temperature'
    );

    temperatureFields.forEach((temperatureField) => {
      const previousTemperature = temperatureField.textContent;
      const previousValue = parseFloat(previousTemperature);

      if (unit === 'Fahrenheit') {
        temperatureField.textContent = `${celsiusToFahrenheit(previousValue)}°F`;
      } else {
        temperatureField.textContent = `${fahrenheitToCelsius(previousValue)}°C`;
      }
    });
  }

  // --------------------------------------------------
  // EVENT HANDLERS
  // --------------------------------------------------

  function addEventListeners() {
    // Fetch and display weather when the search form is submitted
    searchButton.addEventListener('click', async () => {
      if (input.value === '') {
        return;
      }

      try {
        // Remove the previous weather data
        refresh();

        // Fetch weather data for the searched city
        await createDataObject(input.value);

        // Store the fetched data inside AppController
        createBackend();

        // Render the weather data on the page
        renderPage();
      } catch {
        errorModal.showModal();
      } finally {
        // Clear the search input after the request finishes
        input.value = '';
      }
    });

    // Toggle between Fahrenheit and Celsius
    toggle.addEventListener('change', () => {
      if (unit === 'Fahrenheit') {
        unit = 'Celsius';
      } else {
        unit = 'Fahrenheit';
      }

      formatTemperature();
    });

    // Close the Error Modal
    closeErrorModalButton.addEventListener('click', () => {
      refresh()
      errorModal.close();
    })
  }

  // --------------------------------------------------
  // DATA MANAGEMENT
  // --------------------------------------------------

  // Clear the current weather display and reset stored days
  function refresh() {
    cityName = '';
    data = null;
    appController.resetDays();
    main.innerHTML = '';
  }

  // Fetch weather information for the searched city
  async function createDataObject(cityName) {
    try {
      const response = await fetch(
        `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${cityName}?unitGroup=us&key=${VISUAL_CROSSING_API_KEY}&contentType=json`
      );

      data = await response.json();
    } catch {
      errorModal.showModal();
    }
  }

  // Convert the API response into Day objects
  // managed by AppController.
  function createBackend() {
    if (data === null) {
      return;
    }

    cityName = data.address;

    data.days.forEach((day) => {
      const date = day.datetime;
      const temperature = day.temp;
      const condition = day.conditions;
      const feelslike = day.feelslike;
      const humidity = day.humidity;
      const windspeed = day.windspeed;

      appController.addDay(
        date,
        temperature,
        condition,
        feelslike,
        humidity,
        windspeed
      );
    });
  }

  // --------------------------------------------------
  // PAGE RENDERING
  // --------------------------------------------------

  // Render today's weather and the multi-day forecast
  function renderPage() {
    if (data == null) {
      return;
    }

    const days = appController.getDays();
    const today = days[0];

    toggle.checked = true;
    unit = 'Fahrenheit';

    // ----------------------------------------------
    // TODAY'S WEATHER DATA
    // ----------------------------------------------

    let temperature = today.getTemperature();
    let condition = today.getCondition();
    let feelslike = today.getFeelsLike();
    let humidity = today.getHumidity();
    let windspeed = today.getWindspeed();

    // ----------------------------------------------
    // TODAY'S WEATHER CARD
    // ----------------------------------------------

    const todayCard = document.createElement('section');

    todayCard.id = 'weather-container';

    todayCard.innerHTML = `
      <h2 id="city-name">${cityName}</h2>

      <div class="weather-info">
        <div class="temperature">
          <p id="temperature">${temperature}°F</p>
          <p id="condition">${condition}</p>
        </div>

        <div class="details">
          <p>Feels like: <span id="feels-like">${feelslike}°F</span></p>
          <p>Humidity: <span id="humidity">${humidity}%</span></p>
          <p>Wind: <span id="wind">${windspeed} km/h</span></p>
        </div>
      </div>
    `;

    main.appendChild(todayCard);

    // ----------------------------------------------
    // FORECAST SECTION
    // ----------------------------------------------

    const forecastSection = document.createElement('section');

    forecastSection.innerHTML = `
      <section id="forecast">
        <h2>9-Day Forecast</h2>

        <div id="forecast-grid"></div>
      </section>
    `;

    main.appendChild(forecastSection);

    const forecastGrid =
      forecastSection.querySelector('#forecast-grid');

    // Render the upcoming forecast days.
    // The first day is today, so the forecast starts at index 1.
    for (let i = 1; i < days.length - 5; i++) {
      const weekDay = i !== 1 ? days[i].getWeekDay() : 'Tomorrow';

      condition = days[i].getCondition();
      temperature = days[i].getTemperature();

      const forecastCard = document.createElement('div');

      forecastCard.classList.add('forecast-card');

      forecastCard.innerHTML = `
        <h3>${weekDay}</h3>
        <p class="forecast-condition">${condition}</p>
        <p class="forecast-temperature">${temperature}°F</p>
      `;

      forecastGrid.appendChild(forecastCard);
    }
  }

  // --------------------------------------------------
  // INITIALIZATION
  // --------------------------------------------------

  // Create the AppController responsible for storing weather data
  function init() {
    appController = new AppController();
  }

  return {
    init,
    addEventListeners,
  };
}

export default DisplayController;