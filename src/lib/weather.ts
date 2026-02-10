export interface WeatherData {
    temp: number;
    condition: string;
    location: string;
    humidity: number;
    windSpeed: number;
    feelsLike: number;
}

export async function fetchWeather(lat: number = 53.3757, lon: number = -3.0557): Promise<WeatherData> {
    try {
        const response = await fetch(
            `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m,apparent_temperature&timezone=auto`
        );
        const data = await response.json();

        const current = data.current;
        const weatherCode = current.weather_code;

        const condition = getWeatherDescription(weatherCode);

        return {
            temp: Math.round(current.temperature_2m),
            feelsLike: Math.round(current.apparent_temperature),
            condition,
            humidity: current.relative_humidity_2m,
            windSpeed: Math.round(current.wind_speed_10m),
            location: 'Wirral, UK',
        };
    } catch (error) {
        console.error('Weather fetch error:', error);
        return {
            temp: 15,
            feelsLike: 13,
            condition: 'Unavailable',
            humidity: 0,
            windSpeed: 0,
            location: 'London',
        };
    }
}

function getWeatherDescription(code: number): string {
    const weatherCodes: { [key: number]: string } = {
        0: 'Clear Sky',
        1: 'Mostly Clear',
        2: 'Partly Cloudy',
        3: 'Overcast',
        45: 'Foggy',
        48: 'Foggy',
        51: 'Light Drizzle',
        61: 'Rain',
        63: 'Heavy Rain',
        65: 'Very Heavy Rain',
        71: 'Snow',
        80: 'Rain Showers',
        95: 'Thunderstorm',
    };
    return weatherCodes[code] || 'Unknown';
}