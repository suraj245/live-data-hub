import type { CurrentWeather } from "./weather";
import type { Forecast } from "./forecast";
import type { GeoLocation } from "./GeoLocation";
import type { AirData } from "./AirData";

export type WeatherResponse = {
  weather: CurrentWeather;
  forecast: Forecast;
  geo: GeoLocation[];
  air: AirData;
};