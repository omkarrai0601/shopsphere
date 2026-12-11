import { TestBed } from '@angular/core/testing';
import { of, throwError } from 'rxjs';
import { AuthStore } from './auth-store';
import { AuthApi } from './auth-api';
import { StorageService } from '../storage/storage.service';
import { storageFactory } from '../storage/storage.factory';
import { LoginResponse } from '../../models/auth';
import { AuthUser } from '../../models/user';

const fakeLogin = {
  id: 1,
  username: 'emilys',
  accessToken: 'access-123',
  refreshToken: 'refresh-456',
} as LoginResponse;

const fakeAdmin = {
  id: 1,
  username: 'emilys',
  firstName: 'Emily',
  lastName: 'Johnson',
  role: 'admin',
} as AuthUser;

describe('AuthStore', () => {
  let store: AuthStore;
  let fakeApi: { login: () => unknown; me: () => unknown };

  beforeEach(() => {
    localStorage.clear();
    sessionStorage.clear();

    fakeApi = {
      login: () => of(fakeLogin),
      me: () => of(fakeAdmin),
    };

    TestBed.configureTestingModule({
      providers: [
        { provide: AuthApi, useValue: fakeApi },
        { provide: StorageService, useFactory: storageFactory },
      ],
    });
    store = TestBed.inject(AuthStore);
  });

  it('starts logged out', () => {
    expect(store.isLoggedIn()).toBe(false);
    expect(store.isAdmin()).toBe(false);
    expect(store.status()).toBe('anonymous');
  });

  it('login() loads the user and works out isLoggedIn, isAdmin and displayName', () => {
    store.login('emilys', 'emilyspass', false).subscribe();

    expect(store.isLoggedIn()).toBe(true);
    expect(store.isAdmin()).toBe(true);
    expect(store.displayName()).toBe('Emily Johnson');
    expect(store.status()).toBe('authenticated');
  });

  it('saves the tokens in sessionStorage when "Keep me signed in" is not ticked', () => {
    store.login('emilys', 'emilyspass', false).subscribe();

    expect(sessionStorage.getItem('shopsphere.accessToken')).toBe('access-123');
    expect(localStorage.getItem('shopsphere.accessToken')).toBeNull();
  });

  it('saves the tokens in localStorage when "Keep me signed in" is ticked', () => {
    store.login('emilys', 'emilyspass', true).subscribe();

    expect(localStorage.getItem('shopsphere.accessToken')).toBe('access-123');
  });

  it('stays logged out and passes the error on when login fails', () => {
    fakeApi.login = () => throwError(() => new Error('Invalid credentials'));
    let error: unknown;

    store.login('emilys', 'wrong', false).subscribe({ error: (e: unknown) => (error = e) });

    expect(error).toBeInstanceOf(Error);
    expect(store.isLoggedIn()).toBe(false);
    expect(store.status()).toBe('anonymous');
  });

  it('logout() forgets the user and deletes the tokens', () => {
    store.login('emilys', 'emilyspass', false).subscribe();

    store.logout();

    expect(store.isLoggedIn()).toBe(false);
    expect(store.tokens()).toBeNull();
    expect(sessionStorage.getItem('shopsphere.accessToken')).toBeNull();
  });
});
