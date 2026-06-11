import { useState } from "react";
import "./App.css";
import Heading from "./Heading";

import cloudy from "./assets/cloudy.jpg";
import clear from "./assets/clear.jpg";
import rain from "./assets/rain.jpg";
import drizzle from "./assets/drizzle.jpg";
import snow from "./assets/snow.jpg";

import humidityImg from "./assets/humidity.png";
import windImg from "./assets/wind.png";
import searchImg from "./assets/search.img.png";

function App() {
  const apiKey = "b6317dbf20e7de94a79cc5f2cd35c9b3";
  const apiUrl =
    "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";

  const [city, setCity] = useState("");
  const [weatherData, setWeatherData] = useState(null);
  const [error, setError] = useState(false);

  const getWeatherIcon = (condition) => {
    switch (condition) {
      case "Clouds":
        return cloudy;
      case "Clear":
        return clear;
      case "Rain":
        return rain;
      case "Drizzle":
        return drizzle;
      case "Snow":
        return snow;
      default:
        return cloudy;
    }
  };

  const checkWeather = async () => {
    if (!city.trim()) return;

    try {
      const response = await fetch(
        `${apiUrl}${city}&appid=${apiKey}`
      );

      if (response.status === 404) {
        setError(true);
        setWeatherData(null);
        return;
      }

      const data = await response.json();

      setWeatherData(data);
      setError(false);
    } catch (err) {
      setError(true);
      setWeatherData(null);
    }
  };

  return (
    <>
    <Heading />
    <div className="card">
      <div className="search">
        <input type="text" placeholder="Enter City Name" value={city} onChange={(e) => setCity(e.target.value)} onKeyDown={(e) => {
         if (e.key === "Enter") {
               checkWeather();
          }
  }}
/>

        <button onClick={checkWeather}>
          <img src={searchImg} alt="search" />
        </button>
      </div>

      {error && (
        <div className="error">
          Invalid City Name!
        </div>
      )}

      {weatherData && (
        <div className="weather">
          <img
            src={getWeatherIcon(weatherData.weather[0].main)}
            className="weather-icon"
            alt="weather"
          />

          <h1 className="temp">
            {Math.round(weatherData.main.temp)}°C
          </h1>

          <h2 className="city">
            {weatherData.name}
          </h2>

          <div className="details">
            <div className="col">
              <img src={humidityImg} alt="humidity" />

              <div>
                <p className="humidity">
                  {weatherData.main.humidity}%
                </p>
                <p>Humidity</p>
              </div>
            </div>

            <div className="col">
              <img src={windImg} alt="wind" />

              <div>
                <p className="wind">
                  {weatherData.wind.speed} km/hr
                </p>
                <p>Wind</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
    </>
  );
}

export default App;