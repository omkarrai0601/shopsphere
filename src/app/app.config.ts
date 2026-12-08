import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideHttpClient } from '@angular/common/http';      
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';
import { API_BASE_URL } from './core/http/api.tokens';           // Step 2 - importing api_base_url from api.tokens.ts (Angular reads it once when the app starts.)
import { APP_CONFIG, DEFAULT_APP_CONFIG } from './core/config/app-config';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),           // providers: [ ... ]	The list of things Angular keeps ready for anyone who asks
    provideRouter(routes),
    provideHttpClient(),                                            // To switch on HttpClient, Angular's tool for calling APIs. It stays off until you add provideHttpClient()
    { provide: API_BASE_URL, useValue: 'https://dummyjson.com' }, 
    { provide: APP_CONFIG, useValue: DEFAULT_APP_CONFIG },
  ],
};