import "./style.css";

async function fetchData(cityName) {
  const response = await fetch(
    `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${cityName}?unitGroup=us&key=VA8ZDM5Z3LVEM7FRV23EZRVL6&contentType=json`
  );

  const data = await response.json();

  console.log(data);
}

fetchData('Berlin');
