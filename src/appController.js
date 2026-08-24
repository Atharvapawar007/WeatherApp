import Day from './day';

function AppController() {
  let days = [];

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

  function getDays() {
    const newDays = days.map((a) => a);
    return newDays;
  }

  function resetDays() {
    days = [];
  }

  return {
    addDay,
    getDays,
    resetDays,
  };
}

export default AppController;
