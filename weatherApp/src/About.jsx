export default function About() {
  return (
    <main className="weather-app">
      <section className="weather-shell">
        <header className="weather-header">
          <h1 className="weather-heading">About the Weather App</h1>
        </header>

        <article className="weather-card about-card">
          <p className="about-copy">
            Get current weather conditions for selected cities in Nepal. The app
            retrieves live data from OpenWeatherMap and presents it in a simple,
            easy-to-read view.
          </p>

          <ul className="about-features">
            <li>Check temperature and current conditions.</li>
            <li>View feels-like temperature, humidity, wind, and pressure.</li>
            <li>Choose Celsius or Fahrenheit and switch between light and dark themes.</li>
            <li>Your unit and theme preferences are saved in your browser.</li>
          </ul>

          <section className="about-stack" aria-labelledby="about-stack-heading">
            <h2 className="about-subheading" id="about-stack-heading">
              Built with
            </h2>
            <ul className="about-features">
              <li>React for the user interface.</li>
              <li>Vite for development and production builds.</li>
              <li>Axios for weather API requests.</li>
              <li>React Router for page navigation.</li>
              <li>CSS for responsive styling and themes.</li>
              <li>OpenWeatherMap for current weather data.</li>
            </ul>
          </section>
        </article>
      </section>
    </main>
  );
}