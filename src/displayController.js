import AppController from './appController';
import img from './assets/weatherIcon.svg';

function DisplayController() {
  const input = document.querySelector('input');
  const button = document.querySelector('button');
  const main = document.querySelector('main');

  let data = null;
  let appController = null;
  let cityName = '';

  const logo = document.querySelector('img');
  logo.src = img;

  const toggle = document.querySelector('#temperature-toggle');
  let unit = "Fahrenheit"

  function addEventListeners() {
    button.addEventListener('click', async () => {
      if (input.value === '') {
        return;
      }

      try {
        refresh();
        await createDataObject(input.value);
        createBackend();
        renderPage();
      } catch (error) {
        throw new Error(error);
      } finally {
        input.value = '';
      }
    });

    toggle.addEventListener('change', () => {
      if(unit === 'Fahrenheit'){
        unit = 'Celsius'
      }else{
        unit = 'Fahrenheit'
      }

      formatTemperature();
    })
  }

  function celsiusToFahrenheit(celsius) {
    return Number(((celsius * 9 / 5) + 32).toFixed(1));
  }

  function fahrenheitToCelsius(fahrenheit) {
    return Number(((fahrenheit - 32) * 5 / 9).toFixed(1));
  }

  function formatTemperature(){
    const temperatureFields = document.querySelectorAll('.forecast-temperature, #temperature');
    
    temperatureFields.forEach(temperatureField => {
      const previousTemperature = temperatureField.textContent;
      const previousValue = parseFloat(previousTemperature);

      if(unit === 'Fahrenheit'){
        temperatureField.textContent = `${celsiusToFahrenheit(previousValue)}°F`
      }else{
        temperatureField.textContent = `${fahrenheitToCelsius(previousValue)}°C`
      }
    })
  }

  function refresh() {
    main.innerHTML = '';
    appController.resetDays();
  }

  function init() {
    appController = new AppController();
  }

  async function createDataObject(cityName) {
    try {
      const response = await fetch(
        `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${cityName}?unitGroup=us&key=${VISUAL_CROSSING_API_KEY}&contentType=json`
      );
      data = await response.json();
    } catch (error) {
      throw new Error(error);
    }
  }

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

  function renderPage() {
    if (data == null) {
      return;
    }

    const days = appController.getDays();
    const today = days[0];

    //today's attributes
    let temperature = today.getTemperature();
    let condition = today.getCondition();
    let feelslike = today.getFeelsLike();
    let humidity = today.getHumidity();
    let windspeed = today.getWindspeed();

    //today card creation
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

    //forecast section
    const forecastSection = document.createElement('section');
    forecastSection.innerHTML = `
            <section id="forecast">
                <h2>9-Day Forecast</h2>

                <div id="forecast-grid">
                
                </div>
            </section>
        `;
    main.appendChild(forecastSection);

    const forecastGrid = forecastSection.querySelector('#forecast-grid');
    for (let i = 1; i < days.length - 5; i++) {
      let weekDay = i != 1 ? days[i].getWeekDay() : 'Tomorrow';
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

  return {
    init,
    addEventListeners,
  };
}

export default DisplayController;
