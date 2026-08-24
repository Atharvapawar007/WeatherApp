// Map JavaScript's numeric day index (0–6)
// to the corresponding day name.
const days = [
  'Sunday',
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
];

function Day(date, temperature, condition, feelslike, humidity, windspeed) {
  // Convert the API date string into a JavaScript Date object
  // so that we can determine the day of the week.
  const day = new Date(date);

  // getDay() returns:
  // 0 = Sunday, 1 = Monday, ..., 6 = Saturday.
  const weekDay = day.getDay();

  // --------------------------------------------------
  // GETTERS
  // --------------------------------------------------

  // Return the date associated with this weather record.
  function getDate() {
    return date;
  }

  // Return the name of the day of the week.
  function getWeekDay() {
    return days[weekDay];
  }

  // Return the temperature for this day.
  function getTemperature() {
    return temperature;
  }

  // Return the weather condition for this day.
  function getCondition() {
    return condition;
  }

  // Return the "feels like" temperature for this day.
  function getFeelsLike() {
    return feelslike;
  }

  // Return the humidity percentage for this day.
  function getHumidity() {
    return humidity;
  }

  // Return the wind speed for this day.
  function getWindspeed() {
    return windspeed;
  }

  // Expose only the getter functions so that the
  // weather data remains private and cannot be
  // directly modified from outside the Day object.
  return {
    getDate,
    getWeekDay,
    getTemperature,
    getCondition,
    getFeelsLike,
    getHumidity,
    getWindspeed,
  };
}

export default Day;