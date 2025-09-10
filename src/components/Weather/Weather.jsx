import React, { useState } from "react";
import cls from "./Weather.module.scss";

const weatherData = {
  London: { temp: 18, description: "Sunny", icon: "☀" },
  Paris: { temp: 15, description: "Cloudy", icon: "☁" },
  Tokyo: { temp: 22, description: "Rainy", icon: "🌧" },
  Toronto: { temp: 10, description: "Snowy", icon: "❄" },
};

const Weather = () => {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");

  const handleSearch = () => {
    const foundWeather = weatherData[city];
    if (foundWeather) {
      setWeather(foundWeather);
      setError("");
    } else {
      setWeather(null);
      setError("Город не найден ❌");
    }
  };

  return (
    <div className={cls.app}>
      <div className={cls.container}>
        <h1>Weather App</h1>
        <div className={cls.inputBlock}>
          <input
            type="text"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            placeholder="Введите город"
          />
          <button onClick={handleSearch}>Поиск</button>
        </div>

        {weather ? (
          <div className={cls.weatherCard}>
            <div className={cls.icon}>{weather.icon}</div>
            <h2>{city}</h2>
            <p>{weather.description}</p>
            <p>{weather.temp}°C</p>
          </div>
        ) : error ? (
          <p>{error}</p>
        ) : null}
      </div>
    </div>
  );
};

export default Weather;
