import AppController from './appController';
import img from './assets/weatherIcon.svg';

function DisplayController() {
  // ==================================================
  // DOM ELEMENTS
  // ==================================================

  // Search form elements
  const input = document.querySelector('input');
  const searchButton = document.querySelector('#search-form > button');

  // Main page elements
  const main = document.querySelector('main');
  const logo = document.querySelector('img');

  // Temperature unit toggle
  const toggle = document.querySelector('#temperature-toggle');

  // Error modal elements
  const errorModal = document.querySelector('#error-modal');
  const closeErrorModalButton = document.querySelector(
    '#close-error-modal'
  );

  // Loading overlay
  const loader = document.querySelector('#loader');

  // Set the weather app logo
  logo.src = img;


  // ==================================================
  // APPLICATION STATE
  // ==================================================

  // Stores the raw response received from the API
  let data = null;

  // Stores the AppController instance responsible
  // for managing Day objects
  let appController = null;

  // Stores the name of the currently searched city
  let cityName = '';

  // Fahrenheit is the default temperature unit
  let unit = 'Fahrenheit';


  // ==================================================
  // TEMPERATURE CONVERSION
  // ==================================================

  // Convert Celsius to Fahrenheit and round the
  // result to a maximum of one decimal place.
  function celsiusToFahrenheit(celsius) {
    return Number(((celsius * 9) / 5 + 32).toFixed(1));
  }

  // Convert Fahrenheit to Celsius and round the
  // result to a maximum of one decimal place.
  function fahrenheitToCelsius(fahrenheit) {
    return Number((((fahrenheit - 32) * 5) / 9).toFixed(1));
  }


  // ==================================================
  // LOADER
  // ==================================================

  // Display the loading overlay while the API request
  // is being processed.
  function showLoader() {
    loader.classList.add('active');
  }

  // Hide the loading overlay once the API request
  // has finished.
  function hideLoader() {
    loader.classList.remove('active');
  }


  // ==================================================
  // TEMPERATURE FORMATTING
  // ==================================================

  // Convert all temperatures currently displayed on
  // the page when the user switches temperature units.
  function formatTemperature() {
    const temperatureFields = document.querySelectorAll(
      '.forecast-temperature, #temperature'
    );

    temperatureFields.forEach((temperatureField) => {
      // Extract the numeric temperature from the
      // existing text, e.g. "77°F" → 77.
      const previousTemperature = temperatureField.textContent;
      const previousValue = parseFloat(previousTemperature);

      // Convert the displayed value based on the
      // currently selected temperature unit.
      if (unit === 'Fahrenheit') {
        temperatureField.textContent =
          `${celsiusToFahrenheit(previousValue)}°F`;
      } else {
        temperatureField.textContent =
          `${fahrenheitToCelsius(previousValue)}°C`;
      }
    });
  }


  // ==================================================
  // DATA MANAGEMENT
  // ==================================================

  // Clear all currently displayed weather information
  // and reset the application state.
  function refresh() {
    cityName = '';
    data = null;

    appController.resetDays();

    main.innerHTML = '';
  }

  // Fetch weather information for the specified city
  // from the Visual Crossing Weather API.
  async function createDataObject(cityName) {
    const response = await fetch(
      `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${cityName}?unitGroup=us&key=${VISUAL_CROSSING_API_KEY}&contentType=json`
    );

    // fetch() only rejects on network-level failures.
    // Check response.ok to catch HTTP errors such as
    // 400, 404, or 500.
    if (!response.ok) {
      throw new Error('Failed to fetch weather data');
    }

    // Convert the API response into a JavaScript object.
    data = await response.json();
  }

  // Convert the raw API response into Day objects
  // managed by AppController.
  function createBackend() {
    if (data === null) {
      return;
    }

    // Store the city name returned by the API.
    cityName = data.address;

    // Create a Day object for every forecast day.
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


  // ==================================================
  // PAGE RENDERING
  // ==================================================

  // Render today's weather and the upcoming forecast
  // using the data stored in AppController.
  function renderPage() {
    if (data === null) {
      return;
    }

    const days = appController.getDays();
    const today = days[0];

    // Every new search starts with Fahrenheit as the
    // default display unit.
    toggle.checked = true;
    unit = 'Fahrenheit';


    // ----------------------------------------------
    // TODAY'S WEATHER DATA
    // ----------------------------------------------

    const temperature = today.getTemperature();
    const condition = today.getCondition();
    const feelslike = today.getFeelsLike();
    const humidity = today.getHumidity();
    const windspeed = today.getWindspeed();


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


    // ----------------------------------------------
    // FORECAST CARDS
    // ----------------------------------------------

    // The first Day object represents today.
    // Therefore, start rendering from index 1.
    //
    // The loop currently renders the desired number
    // of upcoming forecast days.
    for (let i = 1; i < days.length - 5; i++) {
      // Display "Tomorrow" for the first forecast day.
      // All subsequent days use their actual weekday.
      const weekDay =
        i !== 1 ? days[i].getWeekDay() : 'Tomorrow';

      const condition = days[i].getCondition();
      const temperature = days[i].getTemperature();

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


  // ==================================================
  // EVENT LISTENERS
  // ==================================================

  function addEventListeners() {
    // ----------------------------------------------
    // SEARCH BUTTON
    // ----------------------------------------------

    // Fetch and display weather information when the
    // user clicks the Search button.
    searchButton.addEventListener('click', async () => {
      // Do nothing if the search field is empty.
      if (input.value === '') {
        return;
      }

      // Show the loader before starting the API request.
      showLoader();

      try {
        // Remove the previous weather information.
        refresh();

        // Fetch weather information for the searched city.
        await createDataObject(input.value);

        // Convert API data into Day objects.
        createBackend();

        // Display the newly fetched weather information.
        renderPage();
      } catch {
        // Display the error modal if something goes wrong
        // while fetching or processing the weather data.
        errorModal.showModal();
      } finally {
        // Always hide the loader regardless of whether
        // the request succeeds or fails.
        hideLoader();

        // Clear the search field after the request finishes.
        input.value = '';
      }
    });


    // ----------------------------------------------
    // TEMPERATURE UNIT TOGGLE
    // ----------------------------------------------

    // Switch between Fahrenheit and Celsius whenever
    // the user changes the toggle.
    toggle.addEventListener('change', () => {
      if (unit === 'Fahrenheit') {
        unit = 'Celsius';
      } else {
        unit = 'Fahrenheit';
      }

      // Update all temperatures currently displayed.
      formatTemperature();
    });


    // ----------------------------------------------
    // ERROR MODAL
    // ----------------------------------------------

    // Close the error modal and clear the current
    // weather data when the user clicks OK.
    closeErrorModalButton.addEventListener('click', () => {
      refresh();
      errorModal.close();
    });
  }


  // ==================================================
  // INITIALIZATION
  // ==================================================

  // Create the AppController responsible for managing
  // all Day objects in the application.
  function init() {
    appController = new AppController();
  }


  // ==================================================
  // PUBLIC METHODS
  // ==================================================

  // Expose only the functions needed by index.js.
  return {
    init,
    addEventListeners,
  };
}

export default DisplayController;