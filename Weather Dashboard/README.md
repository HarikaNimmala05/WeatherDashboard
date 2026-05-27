# Weather Dashboard

A responsive weather dashboard built with HTML, CSS, and JavaScript.

## Features

- Fetches live weather data using the wttr.in REST API
- Uses `async`/`await` and the Fetch API
- Includes user-friendly error handling for network failures and invalid city names
- Renders weather metrics dynamically based on user search input

## Usage

1. Open `index.html` in a browser.
2. Enter a city name and click **Search**.
3. The dashboard shows temperature, feels-like estimate, humidity, wind speed, and coordinates.

## Notes

- This project uses a free public geocoding and weather service, so no API key is required.
- The weather dashboard fetches the nearest available location data for the searched city.
