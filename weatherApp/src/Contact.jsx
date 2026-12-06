export default function Contact() {
  return (
    <main className="weather-app">
      <section className="weather-shell">
        <header className="weather-header">
          <h1 className="weather-heading">Contact</h1>
        </header>
        <article className="weather-card contact-card">
          <p className="contact-copy">
            Have feedback or found an issue? When contacting the project
            maintainer, include the city you selected and a description of what
            happened so it is easier to investigate.
          </p>
          <form className="contact-form" aria-label="Contact form">
            <div className="contact-field">
              <label htmlFor="contact-name">Name</label>
              <input
                autoComplete="name"
                id="contact-name"
                name="name"
                required
                type="text"
              />
            </div>
            <div className="contact-field">
              <label htmlFor="contact-email">Email</label>
              <input
                autoComplete="email"
                id="contact-email"
                name="email"
                required
                type="email"
              />
            </div>
            <div className="contact-field">
              <label htmlFor="contact-message">Message</label>
              <textarea
                id="contact-message"
                name="message"
                required
                rows="5"
              />
            </div>
          </form>
          <p className="contact-note">
            This demo does not have a message service configured, so the form
            fields are not submitted yet.
          </p>
          <p className="contact-copy">
            Weather data is provided by{" "}
            <a
              className="contact-link"
              href="https://openweathermap.org/"
              target="_blank"
              rel="noreferrer"
            >
              OpenWeatherMap
            </a>
            .
          </p>
        </article>
      </section>
    </main>
  );
}
