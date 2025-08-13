import { useState, useRef } from "react";
import axios from "axios";
import "./App.css";
import WeatherInfos from "./components/WeatherInfos";
import WeatherInfos5 from "./components/WeatherInfos5";

function App() {
  const [weather, setWeather] = useState(null);
  const [weather5, setWeather5] = useState(null);

  const inputRef = useRef();

  async function searchCity() {
    const city = inputRef.current.value;
    const key = "bfd8484094cb35bfea8771eb317aa821";

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${key}&lang=pt_br&units=metric`;
    const url5Days = `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${key}&lang=pt_br&units=metric`

    const apiInfo = await axios.get(url);
    const apiInfo5Days = await axios.get(url5Days);

    setWeather(apiInfo.data);
    setWeather5(apiInfo5Days.data)
  }

  return (
    <div className="flex flex-col gap-6 justify-center items-center">
      <div className="flex flex-col gap-4 border-1 rounded-lg bg-white shadow-lg py-5 border-blue-200 w-29/30 mt-4 justify-center items-center">
        <h1 className="font-bold text-xl">Previsão do Tempo</h1>
        <input
          ref={inputRef}
          type="text"
          placeholder="Digite o nome da cidade: "
          className="border-1 border-blue-400 px-3 py-2 rounded-md w-3/10"
        />
        <button className="border-1 border-blue-400 bg-blue-400 px-4 py-2 rounded-lg text-white cursor-pointer" onClick={searchCity}>Buscar</button>
      </div>
      {weather && <WeatherInfos weather={weather} />}
      {weather5 && <WeatherInfos5 weather5={weather5}/>}
    </div>
  );
}

export default App;
