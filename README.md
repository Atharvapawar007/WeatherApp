# Weather App

A responsive weather application built as part of [The Odin Project](https://www.theodinproject.com/) curriculum (JavaScript course — Weather App project). It lets users search for a city and view the current conditions along with a multi-day forecast, with the ability to toggle between Fahrenheit and Celsius.

## Features

- 🔍 Search current weather and forecast data for any city
- 🌡️ Toggle between Fahrenheit and Celsius units
- 📅 Multi-day forecast display in a card-based grid layout
- ⏳ Loading indicator while data is being fetched
- ⚠️ Error modal for failed or invalid requests
- 📱 Clean, responsive UI

## Built With

- **JavaScript (ES Modules)** — application logic, organized with the module pattern (factory functions)
- **HTML5 & CSS3** — semantic markup and custom styling (no CSS framework)
- **Webpack** — module bundling and dev server
- **[Visual Crossing Weather API](https://www.visualcrossing.com/weather-api)** — weather data source
- **ESLint & Prettier** — code linting and formatting

## Project Structure

```
src/
├── template.html        # HTML shell / page template
├── style.css             # Global styles
├── index.js              # Entry point — initializes the app
├── displayController.js  # Handles DOM rendering and event listeners
├── appController.js      # Manages the collection of Day objects
├── day.js                # Day factory — models a single day's weather data
└── assets/
    └── weatherIcon.svg   # App logo/icon
```

### Architecture Notes

The app follows a simple separation of concerns using the **factory function / module pattern**:

- **`day.js`** — Models a single day of weather data (date, temperature, condition, feels-like, humidity, wind speed) with getter methods, keeping the underlying data private.
- **`appController.js`** — Maintains the collection of `Day` objects created from API data and exposes methods to add, retrieve, and reset them.
- **`displayController.js`** — Orchestrates everything: fetches data from the API, converts it into `Day` objects via `AppController`, renders the DOM, and wires up event listeners (search, unit toggle, error modal).
- **`index.js`** — Entry point that initializes and starts the `DisplayController`.

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) and npm installed
- A free API key from [Visual Crossing Weather](https://www.visualcrossing.com/weather-api)

### Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd weatherapp
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file in the project root and add your API key:
   ```
   VISUAL_CROSSING_API_KEY=your_api_key_here
   ```

### Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Starts the development server with hot reloading |
| `npm run build` | Builds the app for production into the `dist/` folder |
| `npm run watch` | Builds in watch mode for development |
| `npm run lint` | Runs ESLint on the project |
| `npm run lint:fix` | Runs ESLint and automatically fixes issues |
| `npm run format` | Formats code with Prettier |
| `npm run format:check` | Checks code formatting without making changes |
| `npm run check` | Runs both lint and format checks |
| `npm run clean` | Removes the `dist/` folder |
| `npm run deploy` | Builds and deploys the app to GitHub Pages |

## How It Works

1. The user enters a city name and clicks **Search**.
2. `displayController.js` calls the Visual Crossing API via `createDataObject()` and shows a loading overlay while the request is in flight.
3. The raw API response is transformed into `Day` objects via `AppController`, one per forecast day.
4. `renderPage()` builds the "today" weather card and a forecast grid from the `Day` objects and inserts them into the DOM.
5. If the request fails (invalid city, network issue, etc.), an error modal is shown instead.
6. The Fahrenheit/Celsius toggle re-formats all temperature values currently on the page without re-fetching data.

## Acknowledgements

- Project brief and requirements from [The Odin Project](https://www.theodinproject.com/) — JavaScript course, Weather App assignment.
- Weather data provided by the [Visual Crossing Weather API](https://www.visualcrossing.com/weather-api).

## License

This project is for educational purposes as part of The Odin Project curriculum.