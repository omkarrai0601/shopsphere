import { Injectable } from '@angular/core';
import { StorageService } from './storage.service';

// Saves data in the browser's sessionStorage: it is deleted when the tab is closed.
@Injectable({ providedIn: 'root' })
export class SessionStorageService extends StorageService {
  get(key: string): string | null {
    return sessionStorage.getItem(key);
  }

  set(key: string, value: string): void {
    sessionStorage.setItem(key, value);
  }

  remove(key: string): void {
    sessionStorage.removeItem(key);
  }
}
