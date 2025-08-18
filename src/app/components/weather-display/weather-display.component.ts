import {Component, computed, Input} from '@angular/core';
import {CommonModule} from '@angular/common';
import {WeatherCondition, WeatherData} from '../../models/weather.model';

@Component({
  selector: 'app-weather-display',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './weather-display.component.html',
  styleUrl: './weather-display.component.css'
})
export class WeatherDisplayComponent {
  @Input() weatherData: WeatherData | null = null;
  @Input() weatherCondition: WeatherCondition = 'default';

  Math = Math;

  weatherIcon = computed(() => {
    if (!this.weatherData) return 'bi-cloud-fill';

    const iconCode = this.weatherData.weather[0].icon;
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
  });

  formatTime(timestamp: number): string {
    return new Date(timestamp * 1000).toLocaleTimeString('en-ZA', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false
    });
  }
}
