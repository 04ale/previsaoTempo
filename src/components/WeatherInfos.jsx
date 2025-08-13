import React from "react";

function WeatherInfos({ weather }) {
  if (!weather || !weather.main || !weather.weather) {
    return <div className="text-white">Carregando...</div>;
  }

  function upperLetter(string) {
    if (!string) {
      return "";
    }
    return string.charAt(0).toUpperCase() + string.slice(1);
  }

  return (
    <div className="flex flex-col justify-center py-5 items-center border-1 border-blue-200 w-29/30 rounded-lg bg-white shadow-md gap-5">
      <h2 className="font-bold text-3xl">{weather.name}</h2>
      <div className="flex items-center justify-center">
        <img
          className="h-19"
          src={`http://openweathermap.org/img/wn/${weather.weather[0].icon}.png`}
        />
        <p className="text-3xl font-bold">{Math.round(weather.main.temp)}°C</p>
      </div>
      <p className="text-lg">{upperLetter(weather.weather?.[0]?.description)}</p>
      <div className="flex w-full justify-around">
        <p>Sensação térmica: {Math.round(weather.main.feels_like)}°C</p>
        <p>Umidade: {weather.main.humidity}%</p>
        <p>Pressão: {weather.main.pressure}</p>
      </div>
    </div>
  );
}

export default WeatherInfos;
