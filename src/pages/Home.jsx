import React, { useState, useEffect } from "react";
import "../styles/Home.css";

export default function Home() {
  const [input, setInput] = useState("London"); // what user types
  const [city, setCity] = useState("London"); // what we search
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");

  const apiKey = "310c11796860fdd5f267c929f27b2a20";

  const fetchWeather = async (cityName) => {
    if (!cityName) {
      setError("Please enter a city name");
      return;
    }
    try {
      setError("");
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${cityName.trim()}&appid=${apiKey}&units=metric`
      );
      const data = await response.json();

      if (data.cod !== 200) {
        throw new Error(data.message || "City not found");
      }

      setWeather(data);
    } catch (err) {
      setWeather(null);
      setError(err.message);
    }
  };

  // Load default city on first render
  useEffect(() => {
    fetchWeather(city);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-blue-500 to-indigo-700 text-white p-4">
      <h1 className="text-3xl font-bold mb-6">🌤️ Weather App</h1>

      <div className="flex gap-2 mb-6">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Enter city"
          className="px-4 py-2 rounded-xl text-black focus:outline-none"
        />
        <button
          onClick={() => {
            setCity(input);
            fetchWeather(input);
          }}
          className="px-4 py-2 bg-yellow-400 text-black rounded-xl hover:bg-yellow-300"
        >
          Search
        </button>
      </div>

      {error && <p className="text-red-300">{error}</p>}

      {weather && (
        <div className="bg-white text-black rounded-2xl p-6 shadow-lg text-center w-80">
          <h2 className="text-xl font-semibold">
            {weather.name}, {weather.sys.country}
          </h2>
          <p className="text-4xl font-bold my-2">
            {Math.round(weather.main.temp)}°C
          </p>
          <p className="text-lg capitalize">{weather.weather[0].description}</p>
          <div className="flex justify-around mt-4">
            <div>
              <p className="font-semibold">💧 Humidity</p>
              <p>{weather.main.humidity}%</p>
            </div>
            <div>
              <p className="font-semibold">💨 Wind</p>
              <p>{weather.wind.speed} m/s</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
