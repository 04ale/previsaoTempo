import React from "react";

function WeatherInfos5({ weather5 }) {
  let dailyForecast = {};

  for (let forecast of weather5.list) {
    const date = new Date(forecast.dt * 1000).toLocaleDateString();

    if (!dailyForecast[date]) {
      dailyForecast[date] = forecast;
    }
  }

  function convertDate(date) {
    const newDate = new Date(date.dt * 1000).toLocaleDateString("pt-BR", {
      weekday: "long",
      day: "2-digit",
    });
    return newDate
  }

  function upperLetter(string) {
    if (!string) {
      return "";
    }
    return string.charAt(0).toUpperCase() + string.slice(1);
  }

  const next5DaysForecast = Object.values(dailyForecast).slice(1, 6);

  return (
    <div className="flex justify-around py-7 max-lg:grid max-lg:grid-cols-2 items-center border-1 border-blue-200 w-29/30 text-white rounded-lg bg-white shadow-md gap-5 px-5">
      {next5DaysForecast.map((forecast) => (
        <div key={forecast.dt} className="flex lg:h-40 lg:px-4 flex-col justify-center items-center border-1 border-gray-50 bg-blue-300 p-1 rounded-md shadow-md">
          <p>{upperLetter(convertDate(forecast))}</p>
          <img
            src={`http://openweathermap.org/img/wn/${forecast.weather[0].icon}.png`}
            alt=""
          />
          <p>{forecast.weather.description}</p>
          <p>
            {Math.round(forecast.main.temp_min)} °C Min /{" "}
            {Math.round(forecast.main.temp_max)} °C Max
          </p>
        </div>
      ))}
    </div>
  );
}

export default WeatherInfos5;
