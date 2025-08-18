import {Component, EventEmitter, Output, signal} from '@angular/core';
import {CommonModule} from '@angular/common';
import {FormsModule} from '@angular/forms';

@Component({
  selector: 'app-weather-search',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './weather-search.component.html',
  styleUrl: './weather-search.component.css'
})
export class WeatherSearchComponent {
  @Output() searchCity = new EventEmitter<string>();
  @Output() loadingChange = new EventEmitter<boolean>();

  cityName = signal('');
  isLoading = signal(false);

  // Todo: maybe find a south african city api so we can avoid hardcoding ?
  suggestedCities = [
    'Cape Town', 'Johannesburg', 'Durban', 'Pretoria',
    'Port Elizabeth', 'Bloemfontein', 'Kimberley', 'Polokwane'
  ];

  constructor() {
  }

  setLoading(loading: boolean): void {
    this.isLoading.set(loading);
  }

  onSubmit(): void {
    const city = this.cityName().trim();
    if (city) {
      this.searchCity.emit(city);
    }
  }

  selectCity(city: string): void {
    this.cityName.set(city);
    this.searchCity.emit(city);
  }
}
