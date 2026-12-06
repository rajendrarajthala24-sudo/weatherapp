# Weather App

A responsive weather application built with React and Vite. It uses the OpenWeatherMap API to display current weather information for major cities in Nepal.

## Features

- View current temperature and weather conditions
- Select from Kathmandu, Pokhara, Biratnagar, Lalitpur, and Bhaktapur
- Switch between Celsius and Fahrenheit
- Switch between light and dark themes
- View feels-like temperature, humidity, wind speed, and pressure
- Automatically save the selected unit and theme in the browser
- Show loading and error states

## Technologies

- React
- Vite
- Axios
- OpenWeatherMap API
- CSS

## Getting Started

### Prerequisites

- Node.js
- npm
- An OpenWeatherMap API key

### Installation

1. Clone or download the project.
2. Open the project directory in a terminal.
3. Install the dependencies:

   ```bash
   npm install
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open the local URL shown by Vite in your browser.

## API Configuration

The weather request is configured in `src/Home.jsx`. Replace the existing API key with your own OpenWeatherMap API key:

```javascript
appid=YOUR_API_KEY
```

For a public or shared project, use environment variables and do not commit API keys directly to source code.

## Available Scripts

- `npm run dev` - Start the development server
- `npm run build` - Create a production build
- `npm run preview` - Preview the production build
- `npm run lint` - Run ESLint
