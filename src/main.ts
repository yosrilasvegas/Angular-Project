import { bootstrapApplication } from '@angular/platform-browser';
import { AppComponent } from './app/app';
import { provideHttpClient } from '@angular/common/http';
import { provideRouter } from '@angular/router';
import { routes } from './app/app.routes';

bootstrapApplication(AppComponent, {
  providers: [
    provideHttpClient(),    // <-- Needed for Weather API
    provideRouter(routes),  // <-- Needed for navigation
  ]
}).catch(err => console.error(err));
