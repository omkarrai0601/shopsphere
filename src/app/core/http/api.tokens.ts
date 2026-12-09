// Injecting = asking Angular for it, from any file.

import { InjectionToken } from '@angular/core'; // import { InjectionToken } from '@angular/core' -> Bring in Angular's "label maker"

export const API_BASE_URL = new InjectionToken<string>('API_BASE_URL'); // new InjectionToken(...) -> Making a new label
