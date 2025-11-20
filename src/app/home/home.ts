import { Component, OnInit } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { WeatherService } from '../weather';  // Adjust path if needed
import { CommonModule } from '@angular/common';  // For *ngIf

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [MatCardModule, CommonModule],  // Add CommonModule for directives
  templateUrl: './home.html',
  styleUrls: ['./home.css']
})
export class HomeComponent implements OnInit {
  weatherData: any;  // To store the API response
  city = 'London';  // Default city; you can make this dynamic later

  constructor(private weatherService: WeatherService) {}

  ngOnInit() {
    this.getWeather();
  }

  getWeather() {
    this.weatherService.getWeather(this.city).subscribe({
      next: (data) => {
        this.weatherData = data;
      },
      error: (err) => {
        console.error('Weather fetch error:', err);
        // Optional: Show a user-friendly message
      }
    });
  }
}