export interface WeatherForecast {
  date: string;
  tempMin: number;
  tempMax: number;
  condition: string;
}

export interface WeatherClient {
  getForecast(city: string, days?: number): Promise<WeatherForecast[]>;
  getCurrent(city: string): Promise<WeatherForecast>;
}
