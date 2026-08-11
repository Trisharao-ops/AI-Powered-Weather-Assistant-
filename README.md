# 🌦️ Weather Forecast

A responsive web application providing 5-day weather forecasts and real-time Air Quality Index (AQI) information using REST API integration.

## Features

- 🔍 Search weather information by city
- 🌡️ Display current temperature and weather conditions
- 📅 Provide a 5-day weather forecast
- 🌫️ Display real-time Air Quality Index (AQI)
- 🧪 Display major air pollutants including CO, NO₂, O₃, PM2.5, PM10, and SO₂
- 💧 Display humidity and wind speed
- 🌅 Display sunrise and sunset times
- ⚡ Handle asynchronous API calls using JavaScript
- 📱 Responsive user interface for desktop and mobile devices
- ❌ User-friendly error handling for invalid locations and API errors

## Technologies Used

- HTML5
- CSS3
- JavaScript
- REST APIs
- JSON
- Fetch API

## APIs Used

### OpenWeather API

The application uses OpenWeather REST APIs to retrieve:

- Current weather information
- 5-day weather forecast
- Air quality information

## How It Works

1. The user enters a city name in the search box.
2. JavaScript sends an asynchronous request to the weather API.
3. The API returns weather information in JSON format.
4. JavaScript processes the JSON response.
5. Current weather information is displayed dynamically on the webpage.
6. A separate API request retrieves air quality information using the location coordinates.
7. The application processes the AQI and pollutant data.
8. The 5-day forecast is retrieved and displayed using forecast data from the API.

## Project Structure

```text
Weather-Forecast/
│
├── index.html
├── README.md
├── current-weather.png
├── air-quality.png
└── 5-day-forecast.png
```
## Screenshots

### Current Weather
![Current Weather](current-weather.png)

### Air Quality
![Air Quality](air-quality.png)

### 5-Day Forecast
![5-Day Forecast](5-day-forecast.png)

## Project Highlights

- Implemented asynchronous API calls using JavaScript `fetch()`.
- Processed JSON responses dynamically.
- Integrated multiple REST API endpoints.
- Implemented location-based weather search.
- Designed a responsive and interactive user interface.
- Added error handling and loading feedback for better user experience.

## Future Improvements

- Weather history and charts
- Weather alerts and notifications
- Extended weather forecast
- Additional weather visualizations
