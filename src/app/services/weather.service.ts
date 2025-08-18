import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import { environment } from '../../environments/environment';
import { WeatherData, WeatherCondition } from '../models/weather.model';

@Injectable({
  providedIn: 'root'
})
export class WeatherService {
  private http = inject(HttpClient);
  private readonly apiKey = environment.openWeatherMapApiKey;
  private readonly baseUrl = environment.openWeatherMapBaseUrl;

  getWeather(cityName: string): Observable<WeatherData> {
    if (!cityName.trim()) {
      return throwError(() => new Error('Eish! Please enter a city name.'));
    }

    const url = `${this.baseUrl}/weather?q=${encodeURIComponent(cityName)}&appid=${this.apiKey}&units=metric`;

    return this.http.get<WeatherData>(url).pipe(
      catchError(error => {
        let errorMessage = 'Ag man! Something went wrong with the weather service.';

        if (error.status === 404) {
          errorMessage = `Sorry boet, couldn't find weather for "${cityName}". Check the spelling?`;
        } else if (error.status === 401) {
          errorMessage = 'Eish! There\'s a problem with the API key.';
        } else if (error.status === 0) {
          errorMessage = 'No internet connection, hey. Check your network!';
        } else if (error.status >= 500) {
          errorMessage = 'The weather service is having a bad day. Try again later!';
        }

        return throwError(() => new Error(errorMessage));
      })
    );
  }

  getWeatherCondition(weatherMain: string): WeatherCondition {
    const condition = weatherMain.toLowerCase();

    switch (condition) {
      case 'clear':
        return 'clear';
      case 'clouds':
        return 'cloudy';
      case 'rain':
      case 'drizzle':
        return 'rainy';
      case 'thunderstorm':
        return 'stormy';
      case 'snow':
      case 'mist':
      case 'fog':
        return 'cloudy';
      default:
        return 'default';
    }
  }

  getWeatherIcon(iconCode: string): string {
    switch (iconCode.substring(0, 2)) {
      case '01': return 'bi-sun-fill';
      case '02': return 'bi-cloud-sun-fill';
      case '03': return 'bi-cloud-fill';
      case '04': return 'bi-clouds-fill';
      case '09': return 'bi-cloud-drizzle-fill';
      case '10': return 'bi-cloud-rain-fill';
      case '11': return 'bi-cloud-lightning-rain-fill';
      case '13': return 'bi-cloud-snow-fill';
      case '50': return 'bi-cloud-fog-fill';
      default: return 'bi-cloud-fill';
    }
  }
}
