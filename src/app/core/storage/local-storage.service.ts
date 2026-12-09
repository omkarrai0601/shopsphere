import { Injectable } from '@angular/core';
import { StorageService } from './storage.service';

// Saves data in the browser's localStorage: it stays after the browser is closed.
@Injectable({ providedIn: 'root' })
export class LocalStorageService extends StorageService {
  get(key: string): string | null {
    return localStorage.getItem(key);
  }

  set(key: string, value: string): void {
    localStorage.setItem(key, value);
  }

  remove(key: string): void {
    localStorage.removeItem(key);
  }
}
