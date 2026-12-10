import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { AuthApi } from './auth-api';
import { API_BASE_URL } from '../http/api.tokens';
import { APP_CONFIG, DEFAULT_APP_CONFIG } from '../config/app-config';
import { LoginResponse } from '../../models/auth';

describe('AuthApi', () => {
  let api: AuthApi;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        { provide: API_BASE_URL, useValue: 'https://fake-api.test' },
        { provide: APP_CONFIG, useValue: { ...DEFAULT_APP_CONFIG, tokenExpiryMins: 1 } },
      ],
    });
    api = TestBed.inject(AuthApi);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('login() sends a POST with username, password and expiresInMins', () => {
    const fakeResponse = {
      id: 1,
      username: 'emilys',
      accessToken: 'access-123',
      refreshToken: 'refresh-456',
    } as LoginResponse;
    let result: LoginResponse | undefined;

    api.login('emilys', 'emilyspass').subscribe((r) => (result = r));

    const req = httpMock.expectOne('https://fake-api.test/auth/login');
    expect(req.request.method).toBe('POST');
    expect(req.request.body).toEqual({
      username: 'emilys',
      password: 'emilyspass',
      expiresInMins: 1,
    });
    req.flush(fakeResponse);

    expect(result?.accessToken).toBe('access-123');
  });

  it('me() sends a GET with the access token in the Authorization header', () => {
    api.me('access-123').subscribe();

    const req = httpMock.expectOne('https://fake-api.test/auth/me');
    expect(req.request.method).toBe('GET');
    expect(req.request.headers.get('Authorization')).toBe('Bearer access-123');
    req.flush({});
  });

  it('refresh() sends a POST with the refresh token', () => {
    api.refresh('refresh-456').subscribe();

    const req = httpMock.expectOne('https://fake-api.test/auth/refresh');
    expect(req.request.method).toBe('POST');
    expect(req.request.body).toEqual({ refreshToken: 'refresh-456', expiresInMins: 1 });
    req.flush({ accessToken: 'a', refreshToken: 'b' });
  });
});
