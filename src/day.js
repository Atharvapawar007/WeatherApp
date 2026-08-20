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
  const day = new Date(date);
  const weekDay = day.getDay();

  function getDate() {
    return date;
  }

  function getWeekDay() {
    return days[weekDay];
  }

  function getTemperature() {
    return temperature;
  }

  function getCondition() {
    return condition;
  }

  function getFeelsLike() {
    return feelslike;
  }

  function getHumidity() {
    return humidity;
  }

  function getWindspeed() {
    return windspeed;
  }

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
