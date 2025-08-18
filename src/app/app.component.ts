import {Component, computed, inject, signal, ViewChild} from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {WeatherCondition, WeatherData, WeatherState} from './models/weather.model';
import {CommonModule} from '@angular/common';
import {WeatherSearchComponent} from './components/weather-search/weather-search.component';
import {WeatherDisplayComponent} from './components/weather-display/weather-display.component';
import {LoadingSpinnerComponent} from './components/loading-spinner/loading-spinner.component';
import {WeatherService} from './services/weather.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet,
    CommonModule,
    WeatherSearchComponent,
    WeatherDisplayComponent,
    LoadingSpinnerComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'lekker-forecast';
  @ViewChild('searchComponent') searchComponent!: WeatherSearchComponent;

  private weatherService = inject(WeatherService);

  // state management & computed properties below
  weatherState = signal<WeatherState>({
    data: null,
    loading: false,
    error: null
  });

  currentWeatherCondition = computed((): WeatherCondition => {
    const data = this.weatherState().data;
    if (!data) return 'default';
    return this.weatherService.getWeatherCondition(data.weather[0].main);
  });

  weatherBodyClass = computed(() => {
    const condition = this.currentWeatherCondition();
    return `weather-${condition}`;
  });

  searchWeather(cityName: string): void {
    // updating loading indicator
    this.weatherState.update(state => ({
      ...state,
      loading: true,
      error: null
    }));

    this.searchComponent?.setLoading(true);

    this.weatherService.getWeather(cityName).subscribe({
      next: (data: WeatherData) => {
        this.weatherState.update(state => ({
          ...state,
          data,
          loading: false,
          error: null
        }));
        this.searchComponent?.setLoading(false);
      },
      error: (error: Error) => {
        this.weatherState.update(state => ({
          ...state,
          data: null,
          loading: false,
          error: error.message
        }));
        this.searchComponent?.setLoading(false);
      }
    });
  }

  clearError(): void {
    this.weatherState.update(state => ({
      ...state,
      error: null
    }));
  }
}
