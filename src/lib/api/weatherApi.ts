
import type { WeatherResponse } from "@/src/types/weather/weatherResponse";

export default async function fetchWeather(city: string): Promise<WeatherResponse> {
    
  const response = await fetch(
    `/api/weather?city=${encodeURIComponent(city)}`
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Unable to fetch weather data.");
  }

  return data as WeatherResponse;
}
