import React from 'react'

function WeatherInfos5({weather5}) {
  return (
    <div className="flex flex-col justify-center py-5 items-center border-1 border-blue-200 w-25/30 rounded-lg bg-white shadow-md gap-5">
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

      </div>
    </div>
  )
}

export default WeatherInfos5