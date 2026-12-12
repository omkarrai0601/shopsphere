import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { API_BASE_URL } from '../http/api.tokens';
import { AuthStore } from './auth-store';

/** Adds Authorization: Bearer token to requests going to our API only. */
export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const baseUrl = inject(API_BASE_URL);
  const accessToken = inject(AuthStore).tokens()?.accessToken;

  const isOurApi = req.url.startsWith(`${baseUrl}/`);
  const isLoginOrRefresh = req.url.endsWith('/auth/login') || req.url.endsWith('/auth/refresh');

  if (!accessToken || !isOurApi || isLoginOrRefresh) {
    return next(req);
  }

  const withToken = req.clone({ setHeaders: { Authorization: `Bearer ${accessToken}` } });
  return next(withToken);
};
