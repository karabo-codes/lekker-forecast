export interface WeatherData {
  name: string;
  main: {
    temp: number;
    feels_like: number;
    humidity: number;
    pressure: number;
  };
  weather: Array<{
    id: number;
    main: string;
    description: string;
    icon: string;
  }>;
  wind: {
    speed: number;
    deg?: number;
  };
  sys: {
    country: string;
    sunrise: number;
    sunset: number;
  };
}

export interface WeatherState {
  data: WeatherData | null;
  loading: boolean;
  error: string | null;
}

export type WeatherCondition = 'sunny' | 'rainy' | 'cloudy' | 'stormy' | 'clear' | 'default';
