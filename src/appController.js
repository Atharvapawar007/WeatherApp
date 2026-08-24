import Day from './day';

function AppController() {
  // Stores all weather data as Day objects
  let days = [];

  // --------------------------------------------------
  // DAY MANAGEMENT
  // --------------------------------------------------

  // Create a new Day object from the provided weather data
  // and add it to the days collection.
  function addDay(
    date,
    temperature,
    condition,
    feelslike,
    humidity,
    windspeed
  ) {
    const day = new Day(
      date,
      temperature,
      condition,
      feelslike,
      humidity,
      windspeed
    );

    days.push(day);
  }

  // Return a copy of the days array so the original
  // collection cannot be directly modified from outside.
  function getDays() {
    const newDays = days.map((day) => day);
    return newDays;
  }

  // Remove all stored weather data.
  // Used when searching for a new city or refreshing
  // the current weather information.
  function resetDays() {
    days = [];
  }

  // Expose only the functions required by other modules.
  return {
    addDay,
    getDays,
    resetDays,
  };
}

export default AppController;