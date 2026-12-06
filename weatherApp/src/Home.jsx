import axios from "axios";
import { useEffect, useState } from "react";
import './App.css'

function App() {
  const [weather, setWeather] = useState(null);
  const [city, setCity] = useState("Kathmandu");
  const [unit, setUnit] = useState(localStorage.getItem("unit") || "metric");
  const [theme, setTheme] = useState(localStorage.getItem("theme") || "light");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchWeather = async () => {
      setLoading(true);
      setError("");

      try {
        const response = await axios.get(
          `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=72de51ad550084e5f656e791bfdcf592&units=${unit}`
        );
        setWeather(response.data);
      } catch {
        setError("Weather information could not be loaded.");
      } finally {
        setLoading(false);
      }
    };

    fetchWeather();
  }, [city, unit]);

  const handleUnitChange = () => {
    const newUnit = unit === "metric" ? "imperial" : "metric";
    setUnit(newUnit);
    localStorage.setItem("unit", newUnit);
  };

  const handleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    setTheme(newTheme);
    localStorage.setItem("theme", newTheme);
  };

  const temperatureUnit = unit === "metric" ? "°C" : "°F";
  const windUnit = unit === "metric" ? "m/s" : "mph";
  const weatherIcon = weather?.weather?.[0]?.icon;

  return (
    <div className={`weather-app ${theme}`}>
      <main className="weather-shell">
        <header className="weather-header">
          <h1 className="weather-heading">Weather</h1>
          <div className="weather-actions">
            <button className="weather-action" type="button" onClick={handleUnitChange}>
              {unit === "metric" ? "°F" : "°C"}
            </button>
            <button className="weather-action" type="button" onClick={handleTheme}>
              {theme === "light" ? "Dark" : "Light"}
            </button>
          </div>
        </header>

        <section className="weather-card" aria-live="polite">
          {loading ? (
            <div className="weather-status">
              <p>Loading weather...</p>
            </div>
          ) : error ? (
            <div className="weather-status">
              <p className="weather-error">{error}</p>
            </div>
          ) : weather ? (
            <>
              <div>
                <div className="weather-location">
                  <label htmlFor="city">Location</label>
                  <select id="city" value={city} onChange={(event) => setCity(event.target.value)}>
                    <option value="Kathmandu">Kathmandu</option>
                    <option value="Biratnagar">Biratnagar</option>
                    <option value="Pokhara">Pokhara</option>
                    <option value="Lalitpur">Lalitpur</option>
                    <option value="Bhaktapur">Bhaktapur</option>
                  </select>
                </div>

                <div className="weather-main">
                  {weatherIcon && (
                    <img
                      className="weather-icon"
                      src={`https://openweathermap.org/img/wn/${weatherIcon}@4x.png`}
                      alt={weather.weather?.[0]?.description || "Weather"}
                    />
                  )}
                  <div>
                    <p className="weather-temperature">
                      {Math.round(weather.main.temp)}{temperatureUnit}
                    </p>
                    <p className="weather-condition">{weather.weather?.[0]?.description}</p>
                  </div>
                </div>
              </div>

              <div className="weather-details">
                <div className="weather-detail">
                  <span>Feels like</span>
                  <strong>{Math.round(weather.main.feels_like)}{temperatureUnit}</strong>
                </div>
                <div className="weather-detail">
                  <span>Humidity</span>
                  <strong>{weather.main.humidity}%</strong>
                </div>
                <div className="weather-detail">
                  <span>Wind</span>
                  <strong>{weather.wind.speed} {windUnit}</strong>
                </div>
                <div className="weather-detail">
                  <span>Pressure</span>
                  <strong>{weather.main.pressure} hPa</strong>
                </div>
              </div>
            </>
          ) : null}
        </section>
      </main>
    </div>
  );
}

export default App