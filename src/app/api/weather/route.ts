
import type { CurrentWeather } from "@/src/types/weather/weather";
import type { Forecast } from "@/src/types/weather/forecast";
import type { GeoLocation } from "@/src/types/weather/GeoLocation";
import type { AirData } from "@/src/types/weather/AirData";
import type { WeatherResponse } from "@/src/types/weather/weatherResponse";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const city = searchParams.get("city");
    const apiKey = process.env.OPENWEATHER_API_KEY;

    if (!apiKey) {
      return Response.json(
        { message: "Weather API key is not configured." },
        { status: 500 }
      );
    }

    if (!city?.trim()) {
      return Response.json(
        { message: "Please provide a city name." },
        { status: 400 }
      );
    }

    const encodedCity = encodeURIComponent(city.trim());

    // 1. Fetch current weather, forecast and geolocation together.
    const [weatherResponse, forecastResponse, geoResponse] =
      await Promise.all([
        fetch(
          `https://api.openweathermap.org/data/2.5/weather?q=${encodedCity}&units=metric&appid=${apiKey}`,
          { cache: "no-store" }
        ),
        fetch(
          `https://api.openweathermap.org/data/2.5/forecast?q=${encodedCity}&units=metric&appid=${apiKey}`,
          { cache: "no-store" }
        ),
        fetch(
          `https://api.openweathermap.org/geo/1.0/direct?q=${encodedCity}&limit=5&appid=${apiKey}`,
          { cache: "no-store" }
        ),
      ]);

    if (weatherResponse.status === 404) {
      return Response.json(
        { message: `City "${city}" not found. Please try another city.` },
        { status: 404 }
      );
    }

    if (!weatherResponse.ok) {
      throw new Error("Unable to fetch current weather data.");
    }

    if (!forecastResponse.ok) {
      throw new Error("Unable to fetch forecast data.");
    }

    if (!geoResponse.ok) {
      throw new Error("Unable to fetch geolocation data.");
    }

    const weather: CurrentWeather = await weatherResponse.json();
    const forecast: Forecast = await forecastResponse.json();
    const geo: GeoLocation[] = await geoResponse.json();

    // 2. Air quality requires coordinates from current weather.
    const airResponse = await fetch(
      `https://api.openweathermap.org/data/2.5/air_pollution?lat=${weather.coord.lat}&lon=${weather.coord.lon}&appid=${apiKey}`,
      { cache: "no-store" }
    );

    if (!airResponse.ok) {
      throw new Error("Unable to fetch air quality data.");
    }

    const air: AirData = await airResponse.json();

    // 3. Combine all four API responses.
    const result: WeatherResponse = {
      weather,
      forecast,
      geo,
      air,
    };

    return Response.json(result);
  } catch (error) {
    console.error("Weather API route error:", error);

    return Response.json(
      {
        message:
          error instanceof Error
            ? error.message
            : "Something went wrong while fetching weather data.",
      },
      { status: 500 }
    );
  }
}
