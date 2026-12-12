import { TestBed } from '@angular/core/testing';
import { signal } from '@angular/core';
import { HttpClient, provideHttpClient, withInterceptors } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { authInterceptor } from './auth-interceptor';
import { AuthStore } from './auth-store';
import { API_BASE_URL } from '../http/api.tokens';
import { TokenPair } from '../../models/auth';

describe('authInterceptor', () => {
  let http: HttpClient;
  let httpMock: HttpTestingController;
  const tokens = signal<TokenPair | null>({ accessToken: 'access-123', refreshToken: 'r' });

  beforeEach(() => {
    tokens.set({ accessToken: 'access-123', refreshToken: 'r' });

    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(withInterceptors([authInterceptor])),
        provideHttpClientTesting(),
        { provide: API_BASE_URL, useValue: 'https://fake-api.test' },
        { provide: AuthStore, useValue: { tokens } },
      ],
    });
    http = TestBed.inject(HttpClient);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('adds the token to requests going to our API', () => {
    http.get('https://fake-api.test/auth/me').subscribe();

    const req = httpMock.expectOne('https://fake-api.test/auth/me');
    expect(req.request.headers.get('Authorization')).toBe('Bearer access-123');
    req.flush({});
  });

  it('never sends the token to another website', () => {
    http.get('https://other-site.test/data').subscribe();
    http.get('https://fake-api.test.evil.com/steal').subscribe();

    const other = httpMock.expectOne('https://other-site.test/data');
    const lookalike = httpMock.expectOne('https://fake-api.test.evil.com/steal');
    expect(other.request.headers.has('Authorization')).toBe(false);
    expect(lookalike.request.headers.has('Authorization')).toBe(false);
    other.flush({});
    lookalike.flush({});
  });

  it('skips /auth/login and /auth/refresh', () => {
    http.post('https://fake-api.test/auth/login', {}).subscribe();
    http.post('https://fake-api.test/auth/refresh', {}).subscribe();

    const login = httpMock.expectOne('https://fake-api.test/auth/login');
    const refresh = httpMock.expectOne('https://fake-api.test/auth/refresh');
    expect(login.request.headers.has('Authorization')).toBe(false);
    expect(refresh.request.headers.has('Authorization')).toBe(false);
    login.flush({});
    refresh.flush({});
  });

  it('adds nothing when nobody is logged in', () => {
    tokens.set(null);
    http.get('https://fake-api.test/products').subscribe();

    const req = httpMock.expectOne('https://fake-api.test/products');
    expect(req.request.headers.has('Authorization')).toBe(false);
    req.flush({});
  });
});
