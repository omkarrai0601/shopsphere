import { inject } from '@angular/core';
import { LocalStorageService } from './local-storage.service';
import { SessionStorageService } from './session-storage.service';
import { StorageService } from './storage.service';

// The key where we remember the user's "Keep me signed in" choice.
export const REMEMBER_ME_KEY = 'shopsphere.rememberMe';

// Called by the login (Lesson 10) to save the user's choice.
export function setRememberMe(remember: boolean): void {
  localStorage.setItem(REMEMBER_ME_KEY, String(remember));
}

// Angular calls this once, to create the StorageService for the whole app.
export function storageFactory(): StorageService {
  const local = inject(LocalStorageService);
  const session = inject(SessionStorageService);

  // Checked on every call, so a new choice at login works straight away.
  const chosen = (): StorageService =>
    localStorage.getItem(REMEMBER_ME_KEY) === 'true' ? local : session;

  return {
    get: (key) => chosen().get(key),
    set: (key, value) => chosen().set(key, value),
    remove: (key) => {
      local.remove(key);
      session.remove(key);
    },
  };
}
