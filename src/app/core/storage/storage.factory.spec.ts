import { TestBed } from '@angular/core/testing';
import { REMEMBER_ME_KEY, setRememberMe, storageFactory } from './storage.factory';
import { StorageService } from './storage.service';

describe('StorageService (useFactory)', () => {
  let storage: StorageService;

  beforeEach(() => {
    localStorage.clear();
    sessionStorage.clear();

    TestBed.configureTestingModule({
      providers: [{ provide: StorageService, useFactory: storageFactory }],
    });
    storage = TestBed.inject(StorageService);
  });

  it('uses sessionStorage when "Keep me signed in" is not ticked', () => {
    setRememberMe(false);
    storage.set('token', 'abc');

    expect(sessionStorage.getItem('token')).toBe('abc');
    expect(localStorage.getItem('token')).toBeNull();
  });

  it('uses localStorage when "Keep me signed in" is ticked', () => {
    setRememberMe(true);
    storage.set('token', 'abc');

    expect(localStorage.getItem('token')).toBe('abc');
    expect(sessionStorage.getItem('token')).toBeNull();
  });

  it('reads from the storage that matches the choice', () => {
    setRememberMe(true);
    localStorage.setItem('token', 'from-local');

    expect(storage.get('token')).toBe('from-local');
  });

  it('remove() deletes the key from both storages', () => {
    localStorage.setItem('token', 'a');
    sessionStorage.setItem('token', 'b');

    storage.remove('token');

    expect(localStorage.getItem('token')).toBeNull();
    expect(sessionStorage.getItem('token')).toBeNull();
  });

  it('saves the choice under REMEMBER_ME_KEY', () => {
    setRememberMe(true);
    expect(localStorage.getItem(REMEMBER_ME_KEY)).toBe('true');
  });
});
